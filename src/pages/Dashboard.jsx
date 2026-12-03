import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard">

            <h1>My Dashboard</h1>
            <p>Access your favorite platforms</p>

            <div className="dashboard-cards">

                <Link to="/google" className="site-card google">
                    <span className="site-icon">G</span>
                    <h2>Google</h2>
                    <p>Search the web</p>
                </Link>

                <Link to="/linkedin" className="site-card linkedin">
                    <span className="site-icon">in</span>
                    <h2>LinkedIn</h2>
                    <p>Build your network</p>
                </Link>

                <Link to="/github" className="site-card github">
                    <span className="site-icon">GH</span>
                    <h2>GitHub</h2>
                    <p>Explore repositories</p>
                </Link>

            </div>
        </div>
    );
}

export default Dashboard;