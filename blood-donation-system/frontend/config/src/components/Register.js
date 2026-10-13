import { useState } from "react";

function Register() {

  const [full_name, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name,
          phone,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        alert("Registration Successful!");
        window.location.href = "/login";
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to reach the server. Please verify your Django server is running on http://127.0.0.1:8000.");
    }
  };


  return (

    <div className="register-container">

      <h2>
        Register
      </h2>


      <form onSubmit={handleSubmit}>


        <input
          type="text"
          placeholder="Full Name"
          value={full_name}
          onChange={(e)=>setFullName(e.target.value)}
        />


        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />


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
          Register
        </button>


        <p>
          Already have an account?

          <button
            type="button"
            onClick={()=>window.location.href="/login"}
          >
            Login
          </button>

        </p>


      </form>

    </div>

  );
}


export default Register;