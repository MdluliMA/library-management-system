import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/reading-list">Reading list ({count})</Link>
      <Link to="/book-space">Book a space</Link>
      {isLoggedIn
        ? <button type="button" onClick={logout}>Logout</button>
        : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
    </nav>
  );
}
