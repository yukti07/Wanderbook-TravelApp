import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar__brand">
        WanderBook
      </NavLink>
      <div className="navbar__links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/destinations">Destinations</NavLink>
        <NavLink to="/bookings">My Bookings</NavLink>
      </div>
    </nav>
  );
}
