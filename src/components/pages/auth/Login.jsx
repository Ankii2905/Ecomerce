import { Formik, Form, Field, ErrorMessage } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginThunk } from "../../../redux/thunks/authThunk";
import { loginValidation } from "../validation/Validation";


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="login-wrapper">
      {/* LEFT */}
      <div className="login-left ">
        <h1>Welcome Back 👋</h1>
        <p>
          Login to explore products,  
          track orders & enjoy shopping.
        </p>
      </div>

      {/* RIGHT */}
      <div className="login-right">
        <div className="glass-card">
          <h3>Login Account</h3>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginValidation}
            onSubmit={(values) => {
              dispatch(loginThunk(values)).then((res) => {
                if (res?.payload?.success) {
                  navigate("/profile");
                }
              });
            }}
          >
            <Form>
              <div className="input-group">
                <Field
                  type="email"
                  name="email"
                  placeholder="Email address"
                />
                <ErrorMessage name="email" component="span" />
              </div>

              <div className="input-group">
                <Field
                  type="password"
                  name="password"
                  placeholder="Password"
                />
                <ErrorMessage name="password" component="span" />
              </div>

              <button type="submit" className="login-btn">
                Sign In →
              </button>

              <p className="switch-text">
                New here?{" "}
                <span onClick={() => navigate("/register")}>
                  Create account
                </span>
              </p>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Login;
