import React,{useState} from "react";
import api from "../services/api";
import {useNavigate} from "react-router-dom";
import "./Auth.css";

function Login(){

const navigate = useNavigate();

const [form,setForm] = useState({
email:"",
password:""
});

const handleChange=(e)=>{
setForm({
...form,
[e.target.name]:e.target.value
});
};

const submit = async(e)=>{
e.preventDefault();

try{

const res = await api.post(
"/auth/login",
form
);

localStorage.setItem(
"token",
res.data.token
);
localStorage.setItem(
"user",
JSON.stringify(res.data.user)
);
navigate("/dashboard");

}
catch(error){

alert(
error.response?.data?.message ||
"Login Failed"
);

}
};

return(

<div className="auth-container">

<div className="auth-card">

<h1 className="auth-title">
Welcome Back
</h1>

<h3>Login To Continue</h3>

<form onSubmit={submit}>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<button
type="submit"
className="primary-btn"
>
Login
</button>

</form>

<div className="divider">
Don't have an account?
</div>

<button
className="secondary-btn"
onClick={() => navigate("/register")}
>
Create Account
</button>

</div>

</div>

);
}

export default Login;