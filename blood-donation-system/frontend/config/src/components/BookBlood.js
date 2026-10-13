import { useState } from "react";

function BookBlood() {

  const [patient_name, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [blood_type, setBloodType] = useState("");
  const [units, setUnits] = useState("");
  const [hospital, setHospital] = useState("");
  const [booking_date, setBookingDate] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/bookblood/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patient_name,
          phone,
          email,
          blood_type,
          units,
          hospital,
          booking_date,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        alert("Blood Booked Successfully!");
        window.location.href = "/finddonor";
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Unable to reach the server. Please verify your Django server is running on http://127.0.0.1:8000.");
    }
  };



  return (

    <div className="book-blood-container">


      <h2>
        Book Blood
      </h2>



      <form onSubmit={handleSubmit}>


        <input
          placeholder="Patient Name"
          value={patient_name}
          onChange={(e)=>setPatientName(e.target.value)}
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
          type="number"
          placeholder="Units Required"
          value={units}
          onChange={(e)=>setUnits(e.target.value)}
        />


        <input
          placeholder="Hospital"
          value={hospital}
          onChange={(e)=>setHospital(e.target.value)}
        />


        <input
          type="date"
          value={booking_date}
          onChange={(e)=>setBookingDate(e.target.value)}
        />



        <button type="submit">
          Book Blood
        </button>


      </form>


    </div>

  );

}


export default BookBlood;