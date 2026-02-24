
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Daycares from "./pages/Daycares";
import Daycaressearch from "./pages/Daycaressearch";
import Daycaredetail from "./pages/Daycaredetail";
import Bookingconfirm from "./pages/Bookingconfirm";
import Mybookings from "./pages/Mybookings";
import Mybookingslist from "./pages/Mybookingslist";
import Bookingdetail from "./pages/Bookingdetail";
import Profile from "./pages/Profile";
import Profileedit from "./pages/Profileedit";
import Profilepayments from "./pages/Profilepayments";
import Profilechildren from "./pages/Profilechildren";
import Providerdashboard from "./pages/Providerdashboard";
import Provideravailability from "./pages/Provideravailability";
import Providerrequests from "./pages/Providerrequests";
import Providerearnings from "./pages/Providerearnings";
import Providersettings from "./pages/Providersettings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/daycares" element={<Daycares />} />
      <Route path="/daycares/search" element={<Daycaressearch />} />
      <Route path="/daycares/:id" element={<Daycaredetail />} />
      <Route path="/bookings/confirm" element={<Bookingconfirm />} />
      <Route path="/my-bookings" element={<Mybookings />} />
      <Route path="/my-bookings/list" element={<Mybookingslist />} />
      <Route path="/my-bookings/:id" element={<Bookingdetail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<Profileedit />} />
      <Route path="/profile/payments" element={<Profilepayments />} />
      <Route path="/profile/children" element={<Profilechildren />} />
      <Route path="/provider" element={<Providerdashboard />} />
      <Route path="/provider/availability" element={<Provideravailability />} />
      <Route path="/provider/requests" element={<Providerrequests />} />
      <Route path="/provider/earnings" element={<Providerearnings />} />
      <Route path="/provider/settings" element={<Providersettings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
