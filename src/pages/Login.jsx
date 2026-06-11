
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import loginBg from "../assets/login_travel_bg_1781157078962.png";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    const response = await api.get(
      `/users?email=${email}&password=${password}`
    );

    if (response.data.length > 0) {

      localStorage.setItem(
        "user",
        JSON.stringify(response.data[0])
      );

      navigate("/");
      window.location.reload();

    } else {

      alert("Invalid Credentials");

    }
  }

  return (
    <div className='auth-container login-bg' style={{backgroundImage: `url(${loginBg})`}}>
        <div className='auth-card glass-card'>
            <h1>Login</h1>
    <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button className='auth-btn'>
        Login
      </button>

    </form>
            </div>
    </div>
  );
}

export default Login;