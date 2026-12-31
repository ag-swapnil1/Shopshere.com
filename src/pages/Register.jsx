import { Link, useNavigate } from "react-router";
import { UserRound, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../validate/zodvalid";

export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(signupSchema),
  });

  const [isVisible, setIsVisible] = useState(false);

  const onSubmit = (data) => {
    alert("Account Created! But can't login! server issue");
    alert(
      `Name : ${data.name}\nEmail : ${data.email}\nPassword : ${data.password}`,
    );
    navigate("/auth");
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
          <span className="eyebrow">JOIN THE GOOD SIDE</span>
          <h1>Make yourself at home.</h1>
          <p>Create an account and save the things you love.</p>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label>
              Your name
              <div className="input-icon">
                <UserRound />
                <input
                  autoComplete="off"
                  placeholder="Your name"
                  {...register("name", { required: "Name is required" })}
                />
              </div>
              {errors.name && (
                <p className="form-error">{errors.name.message}</p>
              )}
            </label>
            <label>
              Email address
              <div className="input-icon">
                <Mail />
                <input
                  autoComplete="off"
                  placeholder="Email address"
                  {...register("email", { required: "Email is required" })}
                />
              </div>
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </label>
            <label>
              Password
              <div className="input-icon">
                <LockKeyhole />
                <input
                  type={isVisible ? "text" : "password"}
                  placeholder="Password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                c
                <div
                  onClick={() => {
                    setIsVisible((prev) => !prev);
                  }}
                >
                  {isVisible ? <EyeOff /> : <Eye />}
                </div>
              </div>
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </label>
            <button className="btn btn-dark auth-submit" type="submit">
              {isSubmitting ? "Creating Account" : "Create account ↗"}
            </button>
          </form>
          <div className="auth-switch">
            Already have an account? <Link to="/auth">Sign in</Link>
          </div>
          <small className="demo-note">
            Demo only: any valid email and a password of 6+ characters will
            work. Use an email containing “admin” to preview the admin role.
          </small>
        </div>
      </div>
    </div>
  );
}
