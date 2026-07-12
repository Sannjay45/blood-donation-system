import { useState } from "react";

function FindDonor() {

  const [bloodType, setBloodType] = useState("");
  const [donors, setDonors] = useState([]);
  const [searched, setSearched] = useState(false);


  const searchDonor = async () => {

    if (!bloodType) {
      alert("Please select a blood group");
      return;
    }


    try {

      console.log("Searching for:", bloodType);


      const response = await fetch(
        `http://127.0.0.1:8000/api/donors/?blood_type=${encodeURIComponent(bloodType)}`
      );


      const data = await response.json();


      console.log(data);


      setDonors(data);
      setSearched(true);


    } catch (error) {

      console.error(error);
      alert("Unable to connect to the server.");

    }

  };


  return (

    <div className="find-donor-container">


      <h1>
        Find Blood Donor
      </h1>


      <div className="search-box">


        <select
          value={bloodType}
          onChange={(e)=>setBloodType(e.target.value)}
        >

          <option value="">
            Select Blood Group
          </option>

          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>

        </select>


        <button onClick={searchDonor}>
          Search
        </button>


      </div>



      {searched && (

        <>

        {
          donors.length > 0 ? (

            <table className="donor-table">

              <thead>

                <tr>
                  <th>Name</th>
                  <th>Blood Group</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>State</th>
                </tr>

              </thead>


              <tbody>

                {
                  donors.map((donor)=>(

                    <tr key={donor.id}>

                      <td>{donor.name}</td>
                      <td>{donor.blood_type}</td>
                      <td>{donor.phone}</td>
                      <td>{donor.email}</td>
                      <td>{donor.city}</td>
                      <td>{donor.state}</td>

                    </tr>

                  ))
                }

              </tbody>


            </table>


          ) : (

            <h3 className="no-donor">
              No donors found for {bloodType}
            </h3>

          )

        }


        </>

      )}


    </div>

  );

}


export default FindDonor;