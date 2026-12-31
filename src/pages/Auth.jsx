import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { loginUser } from "../services/authApi";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/authContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validate/zodvalid";

export default function Auth() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const { login } = useAuth();

  const [isVisible, setIsVisible] = useState(false);
  const [apiError, setApiError] = useState("");

  const submitForm = async (data) => {
    try {
      setApiError("");

      const user = await loginUser(data);
      login(user);

      navigate("/");
    } catch (error) {
      setApiError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-art">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1300&q=85"
          alt="Calm home interior"
        />
        <div className="auth-art-copy">
          <span className="eyebrow">GOOD THINGS START HERE</span>
          <h2>
            A little more
            <br />
            <em>you, every day.</em>
          </h2>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to see you.</h1>
          <p>Sign in to pick up right where you left off.</p>

          <form onSubmit={handleSubmit(submitForm)}>
            <label>
              Username
              <div className="input-icon">
                <Mail size={17} />
                <input
                  type="text"
                  placeholder="Username"
                  autoComplete="off"
                  {...register("username")}
                />
              </div>
              {errors.username && (
                <p className="form-error">{errors.username.message}</p>
              )}
            </label>

            <label>
              Password
              <div className="input-icon">
                <Lock size={17} />
                <input
                  type={isVisible ? "text" : "password"}
                  placeholder="Password"
                  autoComplete="current-password"
                  {...register("password")}
                />

                <span onClick={() => setIsVisible((prev) => !prev)}>
                  {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </span>
              </div>
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </label>

            {apiError && (
              <p className="form-error" role="alert">
                {apiError}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-dark auth-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in ↗"}
            </button>
          </form>

          <div className="auth-switch">
            New around here? <Link to="/register">Create an account</Link>
          </div>

          <small className="demo-note">
            Demo credentials: username: emilys, password: emilyspass
          </small>
        </div>
      </div>
    </div>
  );
}
