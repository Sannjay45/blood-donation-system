import { BrowserRouter, Routes, Route } from "react-router-dom";


import './App.css';
import Register from "./components/Register";
import Login from "./components/Login";
import Home from "./components/Home";
import FindDonor from "./components/FindDonor";
import DonateBlood from "./components/DonateBlood";
import BookBlood from "./components/BookBlood";
import Bookings from "./components/Bookings";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/finddonor"
          element={
            <>
              <Navbar />
              <FindDonor />
            </>
          }
        />

        <Route
          path="/donate"
          element={
            <>
              <Navbar />
              <DonateBlood />
            </>
          }
        />

        <Route
          path="/bookblood"
          element={
            <>
              <Navbar />
              <BookBlood />
            </>
          }
        />

        <Route
          path="/bookings"
          element={
            <>
              <Navbar />
              <Bookings />
            </>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;