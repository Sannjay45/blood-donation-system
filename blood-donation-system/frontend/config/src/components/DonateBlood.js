import { useState } from "react";

function DonateBlood() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [blood_type, setBloodType] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/donate/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          blood_type,
          city,
          state,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        alert("Thank you for donating!");
        window.location.href = "/finddonor";
      } else {
        alert(data.message || "Donation failed");
      }
    } catch (error) {
      console.error("Donation error:", error);
      alert("Unable to reach the server. Please verify your Django server is running on http://127.0.0.1:8000.");
    }
  };



  return (

    <div className="donate-container">


      <h2>
        Become a Donor
      </h2>



      <form onSubmit={handleSubmit}>


        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />


        <input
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
          placeholder="Blood Group"
          value={blood_type}
          onChange={(e)=>setBloodType(e.target.value)}
        />


        <input
          placeholder="City"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
        />


        <input
          placeholder="State"
          value={state}
          onChange={(e)=>setState(e.target.value)}
        />



        <button type="submit">
          Donate Blood
        </button>



      </form>


    </div>

  );

}


export default DonateBlood;