import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Maps from "./pages/Maps";
import Hotels from "./pages/Hotels";
import Itinerary from "./pages/Itinerary";
import BudgetTracker from "./pages/BudgetTracker";
import Restaurants from "./pages/Restaurants";
import Transport from "./pages/Transport";
import Notifications from "./pages/notifications";
import Dashboard from "./pages/Dashboard";
import UserProfile from './pages/UserProfile';
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/maps" element={<Maps />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/itinerary" element={<Itinerary />} />
      <Route path="/budget" element={<BudgetTracker />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/transport" element={<Transport />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<UserProfile />}/>

    </Routes>
  );
}

export default App;
