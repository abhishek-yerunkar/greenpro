// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import all your pages
import LandingPage from "./Pages/LandingPage";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import ItemsPage from "./Pages/ItemsPage";
import HomePage from "./Pages/HomePage";
import Health from "./Pages/Health";
import Recommendation from "./Pages/Recommendation";
import Account from "./Pages/Account";
import NavBar from "./Pages/NavBar";
import Subscriptions from "./Pages/Subscriptions";
import SeedPage from "./Pages/Seed";
import CartFinal from "./Pages/CartFinal";
import CheckoutPage from "./Pages/CheckoutPage";
import Notification from "./Pages/Notification";
import PayCard from "./Pages/PayCard";
import OrderPlaced from "./Pages/OrderPlaced";
import TotalBookings from "./Pages/TotalBookings";
import WaterPlant from "./Pages/WaterPlant";
import PlantioPage from "./Pages/PlantioPage";
import Alex from "./Pages/Alex";
import Liora from "./Pages/Liora";
import GreenGarden from "./Pages/GreenGarden";
import NewBookings from "./Pages/NewBookings";
import UpcomingBookings from "./Pages/UpcomingBookings";
import RequestsPage from "./Pages/RequestsPage";
import ComplaintPage from "./Pages/ComplaintPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing & Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Main Pages */}
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/health" element={<Health />} />
        <Route path="/recommendation" element={<Recommendation />} />
        <Route path="/account" element={<Account />} />
        <Route path="/navbar" element={<NavBar />} />

        {/* Subscriptions & Seeds */}
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/seed" element={<SeedPage />} />

        {/* Cart & Checkout */}
        <Route path="/cart" element={<CartFinal />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orderplaced" element={<OrderPlaced />} />

        {/* Notifications & Payments */}
        <Route path="/notification" element={<Notification />} />
        <Route path="/paycard" element={<PayCard />} />

        {/* Bookings */}
        <Route path="/totalbookings" element={<TotalBookings />} />
        <Route path="/newbookings" element={<NewBookings />} />
        <Route path="/upcomingbookings" element={<UpcomingBookings />} />
        <Route path="/requests" element={<RequestsPage />} />
        <Route path="/complaints" element={<ComplaintPage />} />

        {/* Extra Pages */}
        <Route path="/waterplant" element={<WaterPlant />} />
        <Route path="/plantio" element={<PlantioPage />} />

        {/* Special Pages */}
        <Route path="/alex" element={<Alex />} />
        <Route path="/liora" element={<Liora />} />
        <Route path="/greengarden" element={<GreenGarden />} />
      </Routes>
    </Router>
  );
}

export default App;
