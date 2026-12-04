
import { useEffect, useState } from "react";

import { Link } from "react-router";
import { getBookStats } from "../../api/booksApi";
import type { BookStatsDto } from "../../types/book";


function DashboardPage() {
    const [stats, setStats] = useState<BookStatsDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadStats = async () => {
            try {
                setError("");

                const data = await getBookStats();
                setStats(data);
            } catch (error) {
                console.error(error);
                setError("Unable to load statistics");
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    return (
        <div className="dashboard-page">
            <header className="page-header">
                <div>
                    <p className="page-subtitle">OVERVIEW</p>
                    <h1>Dashboard</h1>
                    <p className="page-description">
                        Welcome to your personal library.
                    </p>
                </div>

                <Link to="/collection" className="btn-primary">
                    Explore collection <span>→</span>
                </Link>
            </header>

            <section className="welcome-card">
                <div className="welcome-content">
                    <p className="welcome-label">YOUR PERSONAL LIBRARY</p>

                    <h2>
                        Every book has
                        <br />
                        a story to tell<span>.</span>
                    </h2>

                    <p>
                        Keep your collection organized and discover
                        something new every day.
                    </p>

                    <Link to="/collection" className="welcome-button">
                        View my books →
                    </Link>
                </div>

                <div className="welcome-decoration">✦</div>
            </section>

            <section className="stats-section">
                <div className="section-heading">
                    <div>
                        <p className="page-subtitle">YOUR COLLECTION</p>
                        <h2>Library statistics</h2>
                    </div>
                </div>

                {loading && (
                    <p className="loading-message">Loading statistics...</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {stats && (
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-card-top">
                                <span>Total books</span>
                                <span className="stat-icon">▤</span>
                            </div>

                            <h3>{stats.totalBooks}</h3>
                            <p>Books in your collection</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-card-top">
                                <span>Average year</span>
                                <span className="stat-icon">◷</span>
                            </div>

                            <h3>
                                {stats.averagePublishedYear.toFixed(0)}
                            </h3>
                            <p>Average publication year</p>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}

export default DashboardPage;
