import { useState } from "react";

const Signup = ({ navigate }) => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirm: ""
  });

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-shell">
      <div className="auth-form-side">
        <div className="auth-form-card">
          <h2>Create Account</h2>

          <input name="name" placeholder="Name" onChange={handle} />
          <input name="email" placeholder="Email" onChange={handle} />
          <input name="phone" placeholder="Phone" onChange={handle} />
          <input name="password" type="password" placeholder="Password" onChange={handle} />
          <input name="confirm" type="password" placeholder="Confirm Password" onChange={handle} />

          <button onClick={() => navigate("home")}>Signup</button>

          <p onClick={() => navigate("login")}>Already have account?</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;