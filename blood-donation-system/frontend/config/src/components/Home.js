import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "User";


  return (

    <div className="hero">

      <h1>
        Hi {username} 👋
      </h1>


      <h3>
        FIND THE BEST DONOR FOR YOU
      </h3>


      <h1>
        FIND DONOR
      </h1>


      <p>
        Red Stream helps connect blood donors with recipients quickly and efficiently.
      </p>


      <button onClick={()=>navigate("/finddonor")}>
        Find Donor
      </button>


    </div>

  );
}

export default Home;