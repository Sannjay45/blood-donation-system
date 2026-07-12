import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/home">
        Home
      </Link>

      <Link to="/finddonor">
        Find Donor
      </Link>

      <Link to="/donate">
        Donate Blood
      </Link>

      <Link to="/bookblood">
        Book Blood
      </Link>

      <Link to="/bookings">
        Bookings
      </Link>

      <Link to="/login">
        Logout
      </Link>

    </nav>
  );
}

export default Navbar;