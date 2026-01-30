import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { registerThunk } from "../../../redux/thunks/authThunk";
import { registerValidation } from "../validation/Validation";
import { useState } from "react";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
   console.log("import.meta.env.VITE_API_URL: ",import.meta.env.VITE_API_URL)
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create your account</h2>
          <p>It takes less than a minute 🚀</p>
        </div>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            country: "",
            address: "",
            password: "",
            image: null,
          }}
          validationSchema={registerValidation}
          onSubmit={(values) => {
            dispatch(registerThunk(values)).then((res) => {
              if (res.payload?.success) navigate("/");
            });
          }}
        >
          {({ setFieldValue }) => (
            <Form className="auth-form">
              {/* Name */}
              <div className="two-col">
                <div className="form-group">
                  <label>First Name</label>
                  <Field name="firstName" placeholder="Name" />
                  <ErrorMessage name="firstName" component="span" />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <Field name="lastName" placeholder="Surname" />
                  <ErrorMessage name="lastName" component="span" />
                </div>
              </div>

              {/* Email */}
              <div className="form-group">
                <label>Email</label>
                <Field name="email" placeholder="Email" />
                <ErrorMessage name="email" component="span" />
              </div>

              {/* Country */}
              <div className="form-group">
                <label>Country</label>
                <Field name="country" placeholder="Country" />
                <ErrorMessage name="country" component="span" />
              </div>

              {/* Address */}
              <div className="form-group">
                <label>Address</label>
                <Field name="address" placeholder="Street, City" />
                <ErrorMessage name="address" component="span" />
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label>Profile Photo</label>
                <label className="upload-box">
                  {preview ? (
                    <img src={preview} alt="preview" />
                  ) : (
                    <span>Click to upload image</span>
                  )}
                  <input
                    type="file"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setFieldValue("image", file);
                      setPreview(URL.createObjectURL(file));
                    }}
                  />
                </label>
              </div>

              {/* Password */}
              <div className="form-group">
                <label>Password</label>
                <Field
                  type="password"
                  name="password"
                  placeholder="password"
                />
                <ErrorMessage name="password" component="span" />
              </div>

              <button className="submit-btn" type="submit">
                Create Account
              </button>

              <div className="auth-footer">
                Already registered?
                <span onClick={() => navigate("/")}> Login</span>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
