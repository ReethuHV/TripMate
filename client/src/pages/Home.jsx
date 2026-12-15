
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
    const destinations = [
        {
            name: "Goa",
            subtitle: "Beaches & Beautiful Sunsets",
            image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
        },
        {
            name: "Manali",
            subtitle: "Mountains & Snow Adventures",
            image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
        },
        {
            name: "Mysuru",
            subtitle: "Heritage & Royal Beauty",
            image: "https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=800"
        },
        {
            name: "Kerala",
            subtitle: "Backwaters & Green Landscapes",
            image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800"
        }
    ];

    return (
        <div className="app">

            <nav className="navbar">
                <Link to="/" className="logo">
                    ✈ Trip<span>Mate</span>
                </Link>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#destinations">Destinations</a>
                    <a href="#features">Features</a>
                </div>

                <div className="nav-buttons">
                    <Link to="/login" className="login-btn">
                        Login
                    </Link>

                    <Link to="/register" className="signup-btn">
                        Sign Up
                    </Link>
                </div>
            </nav>

            <section className="hero" id="home">
                <div className="hero-content">
                    <p className="hero-tag">DISCOVER • PLAN • EXPLORE</p>

                    <h1>
                        Explore the World.
                        <br />
                        <span>Create Memories.</span>
                    </h1>

                    <p className="hero-description">
                        Your journey begins here. Discover destinations,
                        organize your travel plans and manage every adventure
                        effortlessly with TripMate.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="explore-btn">
                            Start Your Journey →
                        </Link>
                        <Link to="/login" className="hero-login-btn">
                            Login
                        </Link>
                    </div>
                </div>
            </section>

            <section className="destinations-section" id="destinations">
                <div className="section-heading centered">
                    <p className="hero-tag">EXPLORE PLACES</p>
                    <h2>Popular Destinations</h2>
                    <p>
                        Find inspiration for your next unforgettable journey.
                    </p>
                </div>

                <div className="destination-grid">
                    {destinations.map((place) => (
                        <article className="destination-card" key={place.name}>
                            <img
                                src={place.image}
                                alt={place.name}
                                className="destination-image"
                            />

                            <div className="destination-info">
                                <h3>{place.name}</h3>
                                <p>{place.subtitle}</p>
                                <Link to="/register" className="card-btn">
                                    Plan Your Trip →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-section" id="features">
                <p className="hero-tag">WHY TRIPMATE?</p>
                <h2>Your Next Adventure Starts Here!</h2>
                <p>
                    Plan your journeys, manage your budgets and keep all your
                    travel details organized in one place.
                </p>

                <div className="feature-grid">
                    <div className="feature-card">
                        <span>🗺️</span>
                        <h3>Easy Trip Planning</h3>
                        <p>Create and organize your travel plans easily.</p>
                    </div>

                    <div className="feature-card">
                        <span>💰</span>
                        <h3>Budget Management</h3>
                        <p>Keep track of your travel budget.</p>
                    </div>

                    <div className="feature-card">
                        <span>📅</span>
                        <h3>Manage Your Trips</h3>
                        <p>Update and manage all your saved trips.</p>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <h2>✈ TripMate</h2>
                <p>Make every journey memorable.</p>
                <p>© 2026 TripMate. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Home;
