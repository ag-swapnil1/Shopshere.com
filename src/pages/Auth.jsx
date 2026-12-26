
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [ isVisible, setIsVisible ] = useState(false);

  return (
    <div className="auth-page">
      <div className="auth-art">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1300&q=85"
          alt="Calm home interior"
        />
        <div className="auth-art-copy">
          <span className="eyebrow">GOOD THINGS START HERE</span>
          <h2>A little more<br /><em>you, every day.</em></h2>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to see you.</h1>
          <p>Sign in to pick up right where you left off.</p>

          <form>
            <label>
              Email address
              <div className="input-icon">
                <Mail size={17} />
                <input type="email" required placeholder="Email address"
                  value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </label>
            <label>
              Password
              <div className="input-icon">
                <Lock size={17} />
                <input type={isVisible?"text":'password'} required placeholder="Password"
                  value={password} onChange={(e) => setPassword(e.target.value)} />
                <span onClick={()=>setIsVisible(prev => !prev)}>{isVisible===true?<EyeOff size={16} />:<Eye size={16} />}</span>
              </div>
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-dark auth-submit">Sign in ↗</button>
          </form>

          <div className="auth-switch">
            New around here? <Link to="/register">Create an account</Link>
          </div>
          <small className="demo-note">
            Demo only: any valid email and a password of 6+ characters will work.
            Use an email containing “admin” to preview the admin role.
          </small>
        </div>
      </div>
    </div>
  );
}
