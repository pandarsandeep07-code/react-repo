import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      {/* LEFT IMAGE SECTION */}
      <div className="login-left">
        <div className="login-left-content">
          <h1>
            I found an authentic Vedic priest for my daughter’s wedding.
          </h1>

          <div className="login-badges">
            <span>500+ Purohits</span>
            <span>10K+ Ceremonies</span>
            <span>4.9★ Rating</span>
          </div>
        </div>
      </div>

      {/* RIGHT LOGIN CARD */}
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p>Sign in to access your account</p>

          <form onSubmit={handleLogin}>
            <input type="text" placeholder="Email or Mobile Number" />
            <input type="password" placeholder="Password" />
            <button type="submit">Sign In</button>
          </form>
        </div>
      </div>
    </div>
  );
}
