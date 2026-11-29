import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { registerUser } from "../services/auth";
import { userContext } from "../context/userContext";
import FormField from "../components/FormField";

export default function Register() {
  const { isLogin } = useContext(userContext);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Name is required")
        .min(3, "Min length is 3")
        .max(30, "Max length is 30"),
      email: Yup.string()
        .required("Email is required")
        .email("Enter a valid email"),
      phone: Yup.string()
        .required("Phone is required")
        .matches(/^01[1250][0-9]{8}$/, "Phone is not valid"),
      password: Yup.string()
        .required("Password is required")
        .min(6, "Min length is 6"),
      rePassword: Yup.string()
        .required("Confirm your password")
        .oneOf([Yup.ref("password")], "Passwords do not match"),
    }),
    onSubmit: async (values) => {
      setApiError("");
      const result = await registerUser({
        name: values.name,
        email: values.email,
        phone: values.phone,
        password: values.password,
      });
      if (result.ok) {
        navigate("/login");
      } else if (result.error === "EMAIL_EXISTS") {
        setApiError("This email is already registered");
      } else {
        setApiError("Something went wrong");
      }
    },
  });

  if (isLogin) return <Navigate to="/" replace />;

  return (
    <main className="bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="text-center mb-4">
              <span className="text-primary fw-bold small">MEDIQUEUE</span>
              <h2 className="fw-bold mt-2 mb-1">Create Account</h2>
              <p className="text-secondary mb-0">
                Enter your details to register.
              </p>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                {apiError && (
                  <div className="alert alert-danger" role="alert">
                    {apiError}
                  </div>
                )}

                <form onSubmit={formik.handleSubmit}>
                  <FormField formik={formik} name="name" label="Name" />
                  <FormField
                    formik={formik}
                    name="email"
                    label="Email"
                    type="email"
                  />
                  <FormField
                    formik={formik}
                    name="phone"
                    label="Phone"
                    type="tel"
                  />
                  <FormField
                    formik={formik}
                    name="password"
                    label="Password"
                    type="password"
                  />
                  <FormField
                    formik={formik}
                    name="rePassword"
                    label="Confirm password"
                    type="password"
                  />

                  <div className="d-grid mt-2">
                    <button className="btn btn-primary btn-lg" type="submit">
                      Register
                    </button>
                  </div>
                </form>

                <p className="text-secondary text-center mt-3 mb-0">
                  Already have an account? <Link to="/login">Sign in</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
