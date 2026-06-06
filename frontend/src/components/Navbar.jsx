import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import logo from "../assets/logo1.png";
import { AuthContext } from "../context/auth-context";
import { CartContext } from "../context/cart-context";

function Navbar() {
  const { token, role, user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const getNavLinkClassName = ({ isActive }) =>
    isActive ? "nav-link is-active" : "nav-link";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="site-header">
      <nav className="site-nav">
        <div className="nav-left">
          <NavLink to="/" className="nav-brand">
            <img src={logo} alt="Maqpoon Autos Logo" />
            <div className="nav-brand-copy">
              <span className="nav-kicker">Auto Parts and Workshop Desk</span>
              <span className="nav-label">Maqpoon Autos</span>
            </div>
          </NavLink>

          <div className="nav-primary">
            <NavLink to="/" end className={getNavLinkClassName}>
              Products
            </NavLink>

            {role === "customer" && (
              <>
                <NavLink to="/cart" className={getNavLinkClassName}>
                  Cart ({cartCount})
                </NavLink>
                <NavLink to="/booking" className={getNavLinkClassName}>
                  Bookings
                </NavLink>
                <NavLink to="/orders" className={getNavLinkClassName}>
                  Orders
                </NavLink>
              </>
            )}

            {role === "staff" && (
              <>
                <NavLink to="/staff" end className={getNavLinkClassName}>
                  Dashboard
                </NavLink>
                <NavLink to="/staff/bookings" className={getNavLinkClassName}>
                  Bookings
                </NavLink>
                <NavLink to="/staff/orders" className={getNavLinkClassName}>
                  Orders
                </NavLink>
              </>
            )}
          </div>
        </div>

        <div className="nav-right">
          {token ? (
            <>
              <span className="nav-user">
                {user?.full_name || (role === "staff" ? "Staff Account" : "My Account")}
              </span>
              <button type="button" onClick={handleLogout} className="nav-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getNavLinkClassName}>
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link nav-cta">
                Register
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
