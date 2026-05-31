import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./index.css";

function Navbar() {

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  // Scroll Effect
  useEffect(() => {

    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      if (open) {
        setOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);

  }, [open]);

  // Logout
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setUser(null);

    setOpen(false);

    navigate("/login");

  };

  const close = () => setOpen(false);

  return (

    <nav
      className={`cafe-nav ${
        scrolled ? "cafe-nav--scrolled" : ""
      }`}
    >

      <div className="cafe-nav__inner container">

        {/* Brand */}
        <Link
          className="cafe-nav__brand"
          to="/"
          onClick={close}
        >
          <span className="cafe-nav__logo">☕</span>
          <span className="cafe-nav__name">
            Friends Cafe
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="cafe-nav__links">

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                "cafe-nav__link" +
                (isActive ? " active" : "")
              }
              end
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                "cafe-nav__link" +
                (isActive ? " active" : "")
              }
            >
              Menu
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                "cafe-nav__link" +
                (isActive ? " active" : "")
              }
            >
              🛒 Cart
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/orders"
              className={({ isActive }) =>
                "cafe-nav__link" +
                (isActive ? " active" : "")
              }
            >
              Orders
            </NavLink>
          </li>

          {/* Username */}
          {isLoggedIn && user && (
            <li>
              <span className="cafe-nav__username">
                 {user.name}
              </span>
            </li>
          )}

          <li>

            {isLoggedIn ? (

              <button
                className="cafe-nav__link cafe-nav__link--cta"
                onClick={handleLogout}
              >
                Logout
              </button>

            ) : (

              <NavLink
                to="/login"
                className="cafe-nav__link cafe-nav__link--cta"
              >
                Login
              </NavLink>

            )}

          </li>

        </ul>

        {/* Hamburger */}
        <button
          className={`cafe-nav__burger ${
            open ? "is-open" : ""
          }`}
          onClick={() => setOpen((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>

      </div>

      {/* Mobile Drawer */}
      <div
        className={`cafe-nav__drawer ${
          open ? "is-open" : ""
        }`}
      >

        <ul className="cafe-nav__drawer-links">

          <li>
            <NavLink
              to="/"
              className="cafe-nav__drawer-link"
              end
              onClick={close}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/menu"
              className="cafe-nav__drawer-link"
              onClick={close}
            >
              Menu
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/cart"
              className="cafe-nav__drawer-link"
              onClick={close}
            >
              🛒 Cart
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/orders"
              className="cafe-nav__drawer-link"
              onClick={close}
            >
              Orders
            </NavLink>
          </li>

          {/* Mobile Username */}
          {isLoggedIn && user && (
            <li>
              <span className="cafe-nav__drawer-link">
                 {user.name}
              </span>
            </li>
          )}

          <li>

            {isLoggedIn ? (

              <button
                className="cafe-nav__drawer-link cafe-nav__drawer-link--cta"
                onClick={handleLogout}
              >
                Logout
              </button>

            ) : (

              <NavLink
                to="/login"
                className="cafe-nav__drawer-link cafe-nav__drawer-link--cta"
                onClick={close}
              >
                Login
              </NavLink>

            )}

          </li>

        </ul>

      </div>

    </nav>

  );

}

export default Navbar;