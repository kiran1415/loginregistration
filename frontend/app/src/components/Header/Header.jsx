import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    return (
        <header className="header">
            <div className="header-container">
                <h1 className="logo" onClick={() => navigate("/")}>
                    MyApp
                </h1>

                <div
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </div>

                <nav className={`nav ${menuOpen ? "active" : ""}`}>
                    <NavLink to="/" className="nav-link">
                        Home
                    </NavLink>

                    {!token ? (
                        <>
                            <NavLink to="/login" className="nav-link">
                                Login
                            </NavLink>
                            <NavLink to="/register" className="btn-primary">
                                Register
                            </NavLink>
                        </>
                    ) : (
                        <button
                            className="logout-btn"
                            onClick={() => {
                                localStorage.removeItem("token");
                                navigate("/login");
                            }}
                        >
                            Logout
                        </button>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;