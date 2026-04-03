import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <h2>My Portfolio</h2>
      
        <Link to="/">Home</Link> | {" "}
        <Link to="/contact">Contact</Link> | {" "}
        <Link to="/education">Education</Link> | {" "}
        <Link to="/skills">Skills</Link> | {" "}
        <Link to="/weather">Weather</Link>
      
    </nav>
  );
}

export default Navbar;