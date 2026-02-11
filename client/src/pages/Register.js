import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Register() {

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const navigate=useNavigate();

const handleSubmit = async(e)=>{
e.preventDefault();

await axios.post("http://localhost:5000/api/auth/register",{
name,email,password
});

navigate("/");
};

return (

<div className="login-container">

  <div className="hero-card">
    <i><h1>Fooodieee</h1></i>
    <p>Food anywhere and everywhere</p>
  </div>

  <div className="login-box">

    <h2>Register</h2>

    <input placeholder="Name" onChange={e=>setName(e.target.value)} />

    <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />

    <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

    <button onClick={handleSubmit}>Register</button>

    <p style={{ marginTop: "10px" }}>
      Already have account?{" "}
      <span
        style={{ color: "blue", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        Login here
      </span>
    </p>

  </div>

</div>

);
}

export default Register;