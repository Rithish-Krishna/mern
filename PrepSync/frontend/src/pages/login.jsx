import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [name, setname] = useState("");
    const handlesubmit = (e)=>{
      e.preventDefault();
      console.log(email, name, password)
      setemail("");
      setpassword("");
      setname("");
    }
  return (
  <div>
    <h2>
      Login
    </h2>
  
       <form onSubmit={handlesubmit}>
        <div>
          <label htmlFor="email">EMAIL</label>
          <input type="email" name="" id="email" placeholder="Enter Your Email" value={email} onChange={(x)=>{setemail(x.target.value)}}/>
        </div>
        <div>
          <label htmlFor="pass">Password</label>
          <input type="password" name="" id="pass" placeholder="Enter your passwprd" value={password} onChange={(x)=>{setpassword(x.target.value)}}/>
        </div>
        <button type="submit" onSubmit={handlesubmit}>Submit</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
  </div>
  );
}

export default Login;