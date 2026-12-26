import { Link } from "react-router";

export default function Register() {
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
          <div>
            <label>
              Your name
              <div className="input-icon">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="5" />{" "}
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
                <input type="text" placeholder="Your name" />
              </div>
            </label>
            <label>
              Email address
              <div className="input-icon">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />{" "}
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input type="email" placeholder="Email address" />
              </div>
            </label>
            <label>
              Password
              <div className="input-icon">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="16" r="1" />{" "}
                  <rect x="3" y="10" width="18" height="12" rx="2" />{" "}
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
                <input type="password" placeholder="Password" />
              </div>
            </label>
            <Link className="btn btn-dark auth-submit" to="/account">
              Create account ↗
            </Link>
          </div>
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
