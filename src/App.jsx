import { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Applications from "./pages/Applications";
import AdminJobs from "./pages/AdminJobs";
import AdminApplications from "./pages/AdminApplications";
import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Footer from "./components/Footer";



export default function App() {
  const { user } = useContext(AuthContext);


  return (
    <>
      <ToastContainer />
      <Toaster position="top-right" />
      <Navbar />
      <main className="pt-16 flex-1">
        <Routes >
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
          <Route path="/admin/applications/:jobId" element={<AdminApplications />} />
        </Routes>

      </main>
      {/* Footer */}
      <Footer />
    </>
  );
}
