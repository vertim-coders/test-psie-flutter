import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { UserIcon } from "@heroicons/react/24/solid";
import { Transition } from "@headlessui/react"; // pour animation (optionnel)

export default function Navbar() {
  const { token,user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
    const handleHomeClick = () => {
    if (token) {
      logout(); // ✅ Déconnecter
      navigate("/"); // ✅ Redirection
    } else {
      navigate("/"); // ✅ Normal
    }
  };
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 shadow-md fixed top-0 left-0 w-full h-16 bg-white shadow z-50 shadow z-50">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-emerald-500">JobBoard</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">
          <button onClick={handleHomeClick} className="text-gray-700 hover:text-emerald-500 transition">
            Home
          </button>
          <Link to="/jobs" className="text-gray-700 hover:text-emerald-500 transition">
            Emplois
          </Link>
        {token && user?.role === "admin" && (
        <Link to="/admin/jobs" className="text-gray-700 hover:text-emerald-500 transition">Admin</Link>
      )}
            {token && (
          <Link to="/applications" className="text-gray-700 hover:text-emerald-500 transition">
            Candidatures
          </Link>
        )}
        </div>

        {/* Auth Buttons / Desktop */}
        <div className="hidden md:flex gap-4 items-center">
          {user ? (
            <>
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                <UserIcon className="w-5 h-5" />
                <span>Bonjour, {user.name}</span>
              </div>
              <button
                onClick={logout}
                className="px-4 py-2 border border-emerald-500 text-emerald-500 rounded-md hover:bg-emerald-50 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-emerald-500 text-emerald-500 rounded-md hover:bg-emerald-50 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <Transition
        show={isOpen}
        enter="transition ease-out duration-300 transform"
        enterFrom="-translate-y-2 opacity-0"
        enterTo="translate-y-0 opacity-100"
        leave="transition ease-in duration-200 transform"
        leaveFrom="translate-y-0 opacity-100"
        leaveTo="-translate-y-2 opacity-0"
      >
        <div className="md:hidden mt-2 flex flex-col gap-2">
          <button onClick={handleHomeClick} className="text-gray-700 hover:text-emerald-500 transition">
            Home
          </button>
          <Link to="/jobs" className="text-gray-700 hover:text-emerald-500 transition">
            Jobs
          </Link>

          {user ? (
            <>
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                <UserIcon className="w-5 h-5" />
                <span>Bonjour, {user.name}</span>
              </div>
              <button
                onClick={logout}
                className="px-4 py-2 border border-emerald-500 text-emerald-500 rounded-md hover:bg-emerald-50 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-emerald-500 text-emerald-500 rounded-md hover:bg-emerald-50 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </Transition>
    </nav>
  );
}
