import React from "react";
import logo from "../assets/logo2.png";
import { Link, NavLink } from "react-router-dom";

function Header({ cartItems }) {
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const getNavClassName = ({ isActive }) =>
    `nav-link ${isActive ? "active-nav-link" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg fixed-top smartbite-navbar">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="SmartBite Logo" className="logo" />
        </Link>

        {/* Hamburger Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item mx-lg-4">
              <NavLink className={getNavClassName} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item mx-lg-4">
              <NavLink className={getNavClassName} to="/restaurants">
                Restaurants
              </NavLink>
            </li>
            <li className="nav-item mx-lg-4">
              <NavLink to="/cart" className={getNavClassName}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="currentColor"
                  className="bi bi-cart-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>
                </svg>
                {totalCartItems > 0 && (
                  <span className="cart-count-badge">{totalCartItems}</span>
                )}
              </NavLink>
            </li>
            <li className="nav-item mx-lg-3">
              <NavLink to="/account" className={getNavClassName}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.015-8 4.5 0 .829.672 1.5 1.5 1.5h13c.828 0 1.5-.671 1.5-1.5 0-2.485-3.58-4.5-8-4.5Z" />
                </svg>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
