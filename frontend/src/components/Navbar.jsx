import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaCandyCane,
} from "react-icons/fa";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-bold"
          >
            <FaCandyCane className="text-2xl" />
            <span>Sweet Shop</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                {!isAdmin() && (
                  <Link
                    to="/dashboard"
                    className="hover:text-blue-100 transition"
                  >
                    Dashboard
                  </Link>
                )}

                {isAdmin() && (
                  <Link to="/admin" className="hover:text-blue-100 transition">
                    Admin Panel
                  </Link>
                )}

                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-2">
                    <FaUser />
                    <span>{user.username}</span>
                  </span>

                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition cursor-pointer"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-100 transition">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
