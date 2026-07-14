import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
//A React component is usually a function that returns JSX.

//State = changing data stored inside component
//onchange = {(e)=>{setname(e.target.value)}} -> here e is the event object every object returns it 

function Register() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [name, setname] = useState("");
  const handlesubmit = async (e)=>{
    e.preventDefault();
    console.log(email, name, password)
    try{
    const response = await api.post("/auth/register",{
      name,
      email,
      password,
    });
    console.log(response.data);
  }
  catch(error){  
    if(error.response.status == 400){
    console.log(error.response.data);}
    else{
      console.log(error.response.data);
    }
  }
    setemail("");
    setpassword("");
    setname("");
  }
return (
  <div>
    <h2>Register</h2>
     <form onSubmit={handlesubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" name="" id="name" placeholder="Enter your name" value={name} onChange={(x)=>{setname(x.target.value)}}/>
      </div>
      <div>
      <label htmlFor="reg_email">Email</label>
      <input type="email" name="" id="reg_email" placeholder="Enter your email" value={email} onChange={(x)=>{setemail(x.target.value)}}/>
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" name="" id="password" placeholder="Enter a password" value={password} onChange={(x)=>{setpassword(x.target.value)}}/>
      </div>
      <button type="submit" onClick={handlesubmit}>Submit</button>
    </form>
    <p>Already have an account? <Link to="/login">Login</Link></p>
  </div>);
}

export default Register;