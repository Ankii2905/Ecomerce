import * as Yup from "yup";

// ✅ Yup validation
//loginValidation
 const loginValidation = Yup.object({
    email: Yup.string().email("Invalid email").required("Email required"),
    password: Yup.string().required("Password required"),
  });

  //registervalidation
  const registerValidation = Yup.object({
    firstName: Yup.string().required("First name required"),
    lastName: Yup.string().required("Last name required"),
    email: Yup.string().email("Invalid email").required("Email required"),
    country: Yup.string().required("Country required"),
    address: Yup.string().required("Address required"),
    image: Yup.mixed().required("Image is required"),
    password: Yup.string()
      .min(6, "Min 6 characters")
      .required("Password required"),
  });

  export{
    loginValidation,
    registerValidation,
  }