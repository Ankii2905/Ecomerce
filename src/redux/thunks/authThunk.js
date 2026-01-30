import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

//login
const loginThunk = createAsyncThunk(
  "/login",
  async (data, { rejectWithValue }) => {
    try {
      const resp = await API.post(
        "/api/auth/login",
        {
          email: data.email,
          password: data.password,
        },
      );
      const { success, token, user } = resp.data;
      if (success) {
        localStorage.setItem("token", token);
        localStorage.setItem("users", JSON.stringify(user));
      }
      return resp.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);
//register
const registerThunk = createAsyncThunk(
  "/register",
  async (data, { rejectWithValue }) => {
    try {
      // ✅ FormData required for file upload
      const formData = new FormData();
      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("email", data.email);
      formData.append("country", data.country);
      formData.append("address", data.address);
      formData.append("password", data.password);
      formData.append("image", data.image);

      console.log("==== FORM DATA TO BE SENT ====");
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const resp = await API.post(
        "/api/auth/register",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      console.log("==== RESPONSE FROM BACKEND ====");
      console.log(resp.data);

      return resp.data;
    } catch (error) {
      console.error(
        "Register Thunk Error:",
        error.response?.data || error.message,
      );
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Registration failed",
        },
      );
    }
  },
);
//getprofile
const getProfileThunk = createAsyncThunk(
  "/getprofile",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const resp = await API.get(
        "api/auth/getprofile",
        {
          headers: {
            Authorization: `Bearer${token}`,
          },
        },
      );
      return resp.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

export { loginThunk, registerThunk, getProfileThunk };
