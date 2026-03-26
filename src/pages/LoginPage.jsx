import { useState } from "react";

const LoginPage = ({ navigate }) => {
  const [form, setForm] = useState({ email: "", password: "" });

  return (
    <div className="auth-shell">
      <div className="auth-form-side">
        <div className="auth-form-card">
          <h2>Login</h2>

          <input placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button onClick={() => navigate("home")}>Login</button>

          <p onClick={() => navigate("signup")}>Create account</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;