import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      console.log(data);

      if (data.status === "success") {
        alert("Login Successful!");
        localStorage.setItem(
          "username",
          data.username || data.full_name
        );
        navigate("/home");
      } else {
        alert(data.message || "Invalid Gmail or Password. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Unable to reach the server. Please verify your Django server is running on http://127.0.0.1:8000.");
    }
  };



  return (

    <div className="login-container">


      <h2>
        Login
      </h2>


      <form onSubmit={handleSubmit}>


        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

        />



        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

        />



        <button type="submit">

          Login

        </button>



        <p>

          Don't have an account?


          <button

            type="button"

            onClick={()=>navigate("/")}

          >

            Register

          </button>


        </p>


      </form>


    </div>

  );

}


export default Login;