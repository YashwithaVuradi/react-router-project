import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home, About, Services, Contact, StudentDetails, NotFound } from "./components/Pages";
import './App.css'

const linkStyle = ({ isActive }) => ({
  marginRight: 14, fontWeight: isActive ? "bold" : "normal",
  color: isActive ? "#00684a" : "#334155", textDecoration: isActive ? "underline" : "none"
});
 
function App() {
  return (
    <BrowserRouter>
      <h1>React Router</h1>
      <nav className="card">
        <NavLink to="/" style={linkStyle} end>Home</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/services" style={linkStyle}>Services</NavLink>
        <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default App;