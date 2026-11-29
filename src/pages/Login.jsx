import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth";
import { userContext } from "../context/userContext";
import FormField from "../components/FormField";

export default function Login() {
  const { isLogin, setLogin } = useContext(userContext);
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .required("Email is required")
        .email("Enter a valid email"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setApiError("");
      const result = await loginUser(values);
      if (result.ok) {
        setLogin(result.user);
        navigate("/");
      } else {
        setApiError("Incorrect email or password");
      }
    },
  });

  // لو المستخدم مسجّل دخول أصلاً، ما يشوفش صفحة الدخول
  if (isLogin) return <Navigate to="/" replace />;

  return (
    <main className="bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="text-center mb-4">
              <span className="text-primary fw-bold small">MEDIQUEUE</span>
              <h2 className="fw-bold mt-2 mb-1">Sign In</h2>
              <p className="text-secondary mb-0">
                Enter your details to log in.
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
                  <FormField
                    formik={formik}
                    name="email"
                    label="Email"
                    type="email"
                  />
                  <FormField
                    formik={formik}
                    name="password"
                    label="Password"
                    type="password"
                  />

                  <div className="d-grid mt-2">
                    <button className="btn btn-primary btn-lg" type="submit">
                      Login
                    </button>
                  </div>
                </form>

                <p className="text-secondary text-center mt-3 mb-0">
                  No account yet? <Link to="/register">Register</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
