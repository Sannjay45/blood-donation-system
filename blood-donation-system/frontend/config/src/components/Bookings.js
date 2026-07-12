import { useEffect, useState } from "react";

function Bookings() {

  const [bookings, setBookings] = useState([]);


  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/bookings/")
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.log(error));

  }, []);



  return (

    <div className="bookings-container">


      <h2 className="bookings-title">
        Blood Booking Requests
      </h2>



      <table className="bookings-table">


        <thead>

          <tr>

            <th>ID</th>
            <th>Patient Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Blood Group</th>
            <th>Units</th>
            <th>Hospital</th>
            <th>Booking Date</th>

          </tr>

        </thead>



        <tbody>

          {
            bookings.length > 0 ? (

              bookings.map((booking) => (

                <tr key={booking.id}>

                  <td>{booking.id}</td>
                  <td>{booking.patient_name}</td>
                  <td>{booking.phone}</td>
                  <td>{booking.email}</td>
                  <td>{booking.blood_type}</td>
                  <td>{booking.units}</td>
                  <td>{booking.hospital}</td>
                  <td>{booking.booking_date}</td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="8">
                  No Bookings Found
                </td>
              </tr>

            )

          }


        </tbody>


      </table>


    </div>

  );

}


export default Bookings;