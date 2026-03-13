import React from "react";
import { NavLink } from "react-router-dom";

const CATEGORIES = [
  "general",
  "business",
  "technology",
  "sports",
  "entertainment",
  "health",
  "science",
];

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          News<span>App</span>
        </NavLink>
        <ul className="navbar-links">
          {CATEGORIES.map((category) => (
            <NavLink
              className={({ isActive }) => (isActive ? "nav-items-class" : "")}
              to={`/category/${category}`}
            >
              <li key={category}>{category}</li>
            </NavLink>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
