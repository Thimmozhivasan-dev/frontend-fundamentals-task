import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/counter">Counter</NavLink>
      <NavLink to="/string">String</NavLink>
      <NavLink to="/array">Array</NavLink>
      <NavLink to="/todo">Todo</NavLink>
    </div>
  );
}