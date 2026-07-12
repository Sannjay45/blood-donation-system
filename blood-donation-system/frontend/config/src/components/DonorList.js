import { useEffect, useState } from "react";
import axios from "axios";

function DonorList() {

  const [donors, setDonors] = useState([]);


  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/donors/")
      .then((res) => {

        setDonors(res.data);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);



  return (

    <div className="donor-list-container">


      <h1>
        Available Donors
      </h1>


      <table className="donor-list-table">


        <thead>

          <tr>

            <th>Name</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>City</th>

          </tr>

        </thead>



        <tbody>

          {
            donors.map((d) => (

              <tr key={d.id}>

                <td>{d.name}</td>
                <td>{d.blood_type}</td>
                <td>{d.phone}</td>
                <td>{d.city}</td>

              </tr>

            ))
          }

        </tbody>


      </table>


    </div>

  );

}


export default DonorList;