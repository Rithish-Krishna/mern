function Login() {
  return (
  <div>
    <h2>
      Login
    </h2>
  
      <form action="">
        <div>
          <label htmlFor="email">EMAIL</label>
          <input type="email" name="" id="email" placeholder="Enter Your Email"/>
        </div>
        <div>
          <label htmlFor="pass">Password</label>
          <input type="password" name="" id="pass" placeholder="Enter your passwprd"/>
        </div>
        <button type="submit">Submit</button>
      </form>
      <p>Don't have an account? Register</p>
  </div>
  );
}

export default Login;