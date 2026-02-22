import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    const token = localStorage.getItem("token");

    return (

        <div className="home">

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to MyApp 🚀</h1>
                    <p>
                        A modern authentication system built with React & FastAPI.
                    </p>
                    {!token && (
                        <div className="hero-buttons">
                            <Link to="/register" className="btn-primary">
                                Get Started
                            </Link>
                            <Link to="/login" className="btn-secondary">
                                Login
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2>Why Choose Us?</h2>

                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>⚡ Fast</h3>
                        <p>Built with modern technologies for blazing fast performance.</p>
                    </div>

                    <div className="feature-card">
                        <h3>🔐 Secure</h3>
                        <p>JWT authentication with secure backend integration.</p>
                    </div>

                    <div className="feature-card">
                        <h3>📱 Responsive</h3>
                        <p>Works perfectly on mobile, tablet, and desktop.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;