import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Otp from "./pages/Otp";
import ProfileSetup from "./pages/ProfileSetup";
import Dashboard from "./pages/Dashboard";
import Requests from "./pages/Requests";
import Chats from "./pages/Chats";
import BookSession from "./pages/BookSession";
import MySessions from "./pages/MySessions";
import Admin from "./pages/Admin";
import VideoCall from "./pages/VideoCall";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/profile-setup" element={<ProfileSetup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/requests" element={<Requests />} />
      <Route path="/chats" element={<Chats />} />
      <Route path="/book-session/:id" element={<BookSession />} />
      <Route path="/my-sessions" element={<MySessions />} />
      <Route path="/video-call/:roomId" element={<VideoCall />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;