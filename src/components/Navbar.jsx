import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { userContext } from "../context/userContext";
import icon from "../assets/mediqueue-icon.svg";

const privateLinks = [
  { to: "/book", label: "Book" },
  { to: "/queue", label: "Queue" },
  { to: "/history", label: "History" },
  { to: "/staff", label: "Staff" },
];

const publicLinks = [
  { to: "/login", label: "Login" },
  { to: "/register", label: "Register" },
];

export default function Navbar() {
  const { isLogin, loading, logout } = useContext(userContext);
  const [open, setOpen] = useState(false);

  const links = loading ? [] : isLogin ? privateLinks : publicLinks;

  const closeMenu = () => setOpen(false);

  const handleLogout = async () => {
    closeMenu();
    await logout();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <Link
        to="/"
        className="navbar-brand d-flex align-items-center gap-2 fw-bold"
        onClick={closeMenu}
      >
        <img src={icon} alt="" width="36" height="36" />
        MediQueue
      </Link>

      <button
        type="button"
        className="navbar-toggler"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className={"collapse navbar-collapse" + (open ? " show" : "")}>
        <div className="navbar-nav ms-auto align-items-lg-center">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-link${isActive ? " active fw-bold" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {isLogin && (
            <>
              <span className="d-none d-lg-block border-start border-light border-opacity-50 align-self-stretch mx-2"></span>
              <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
                <span className="text-white small">{isLogin.name}</span>
                <button
                  type="button"
                  className="btn btn-light btn-sm fw-semibold text-primary"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}