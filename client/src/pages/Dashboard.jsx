
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [trips, setTrips] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const fetchData = async () => {
            try {
                const headers = {
                    Authorization: `Bearer ${token}`
                };

                const [tripResponse, expenseResponse] =
                    await Promise.all([
                        fetch("http://localhost:5000/api/trips", { headers }),
                        fetch("http://localhost:5000/api/expenses", { headers })
                    ]);

                const tripData = await tripResponse.json();
                const expenseData = await expenseResponse.json();

                if (!tripResponse.ok) {
                    throw new Error(
                        tripData.message || "Unable to fetch trips"
                    );
                }

                if (!expenseResponse.ok) {
                    throw new Error(
                        expenseData.message || "Unable to fetch expenses"
                    );
                }

                setTrips(
                    Array.isArray(tripData)
                        ? tripData
                        : Array.isArray(tripData.trips)
                            ? tripData.trips
                            : []
                );

                setExpenses(
                    Array.isArray(expenseData) ? expenseData : []
                );

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleDeleteTrip = async (tripId) => {
        if (!window.confirm("Are you sure you want to delete this trip?")) {
            return;
        }

        try {
            setDeletingId(tripId);

            const token = sessionStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/trips/${tripId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete trip");
            }

            setTrips(previous =>
                previous.filter(trip => trip._id !== tripId)
            );

            alert("Trip deleted successfully!");

        } catch (err) {
            alert(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        navigate("/login");
    };

    const getTripExpenses = (tripId) => {
        return expenses
            .filter(expense =>
                String(
                    expense.trip?._id || expense.trip
                ) === String(tripId)
            )
            .reduce(
                (total, expense) =>
                    total + Number(expense.amount || 0),
                0
            );
    };

    const totalBudget = trips.reduce(
        (total, trip) => total + Number(trip.budget || 0),
        0
    );

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
    );

    const remainingBudget = totalBudget - totalExpenses;

    const styles = {
        page: {
            minHeight: "100vh",
            background: "#f5f7fb",
            fontFamily: "Arial, sans-serif",
            color: "#1e293b"
        },
        navbar: {
            height: "72px",
            background: "#ffffff",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 7%",
            boxSizing: "border-box"
        },
        logo: {
            fontSize: "25px",
            fontWeight: "bold",
            color: "#1d4ed8",
            margin: 0
        },
        logout: {
            background: "#fff1f2",
            color: "#be123c",
            border: "none",
            borderRadius: "7px",
            padding: "10px 20px",
            fontWeight: "600",
            cursor: "pointer"
        },
        container: {
            maxWidth: "1100px",
            width: "100%",
            margin: "0 auto",
            padding: "42px 25px",
            boxSizing: "border-box"
        },
        welcome: {
            marginBottom: "30px"
        },
        summaryGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "20px",
            marginBottom: "38px"
        },
        summaryCard: {
            background: "#ffffff",
            border: "1px solid #e8edf5",
            borderRadius: "12px",
            padding: "23px",
            boxSizing: "border-box"
        },
        sectionHeader: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "22px"
        },
        headerButtons: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
        },
        createButton: {
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 20px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
        },
        expensesButton: {
            background: "#16a34a",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 20px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
        },
        tripGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "22px",
            alignItems: "stretch"
        },
        tripCard: {
            background: "#ffffff",
            border: "1px solid #e5eaf1",
            borderRadius: "13px",
            padding: "24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            boxShadow: "0 3px 12px rgba(15,23,42,0.04)"
        },
        tripTitle: {
            fontSize: "21px",
            color: "#172554",
            margin: "0 0 18px",
            overflowWrap: "anywhere"
        },
        detail: {
            fontSize: "14px",
            color: "#475569",
            margin: "0 0 13px",
            lineHeight: "1.6",
            overflowWrap: "anywhere"
        },
        budgetBox: {
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "9px",
            padding: "15px",
            marginTop: "10px",
            marginBottom: "15px"
        },
        progressBackground: {
            height: "9px",
            background: "#e2e8f0",
            borderRadius: "20px",
            overflow: "hidden",
            marginTop: "10px"
        },
        actions: {
            display: "flex",
            gap: "12px",
            marginTop: "auto",
            paddingTop: "15px"
        },
        edit: {
            flex: 1,
            padding: "11px 8px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "7px",
            fontWeight: "600",
            cursor: "pointer"
        },
        delete: {
            flex: 1,
            padding: "11px 8px",
            background: "#fee2e2",
            color: "#b91c1c",
            border: "none",
            borderRadius: "7px",
            fontWeight: "600",
            cursor: "pointer"
        }
    };

    return (
        <div style={styles.page}>

            <nav style={styles.navbar}>
                <h2 style={styles.logo}>✈ TripMate</h2>

                <button style={styles.logout} onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <main style={styles.container}>

                <section style={styles.welcome}>
                    <h1 style={{
                        fontSize: "30px",
                        color: "#172554",
                        margin: "0 0 10px"
                    }}>
                        Welcome to TripMate!
                    </h1>

                    <p style={{ color: "#64748b", margin: 0 }}>
                        Organize your journeys and make every trip memorable.
                    </p>
                </section>

                <section style={styles.summaryGrid}>

                    <div style={styles.summaryCard}>
                        <p style={{ color: "#64748b", margin: "0 0 12px" }}>
                            Total Trips
                        </p>
                        <h2 style={{
                            color: "#2563eb",
                            fontSize: "30px",
                            margin: 0
                        }}>
                            {loading ? "..." : trips.length}
                        </h2>
                    </div>

                    <div style={styles.summaryCard}>
                        <p style={{ color: "#64748b", margin: "0 0 12px" }}>
                            Total Budget
                        </p>
                        <h2 style={{ color: "#172554", margin: 0 }}>
                            {loading ? "..." : `₹${totalBudget.toLocaleString("en-IN")}`}
                        </h2>
                    </div>

                    <div style={styles.summaryCard}>
                        <p style={{ color: "#64748b", margin: "0 0 12px" }}>
                            Total Expenses
                        </p>
                        <h2 style={{ color: "#dc2626", margin: 0 }}>
                            {loading ? "..." : `₹${totalExpenses.toLocaleString("en-IN")}`}
                        </h2>
                    </div>

                    <div style={styles.summaryCard}>
                        <p style={{ color: "#64748b", margin: "0 0 12px" }}>
                            Remaining Budget
                        </p>
                        <h2 style={{
                            color: remainingBudget < 0 ? "#dc2626" : "#16a34a",
                            margin: 0
                        }}>
                            {loading ? "..." : `₹${remainingBudget.toLocaleString("en-IN")}`}
                        </h2>
                    </div>

                </section>

                <section>

                    <div style={styles.sectionHeader}>

                        <h2 style={{
                            color: "#172554",
                            fontSize: "23px",
                            margin: 0
                        }}>
                            My Trips
                        </h2>

                        <div style={styles.headerButtons}>

                            <button
                                style={styles.expensesButton}
                                onClick={() => navigate("/expenses")}
                            >
                                Manage Expenses
                            </button>

                            <button
                                style={styles.createButton}
                                onClick={() => navigate("/create-trip")}
                            >
                                + Create New Trip
                            </button>

                        </div>
                    </div>

                    {loading ? (
                        <p>Loading your trips...</p>
                    ) : error ? (
                        <p style={{ color: "#dc2626" }}>{error}</p>
                    ) : trips.length === 0 ? (
                        <div style={{
                            ...styles.summaryCard,
                            textAlign: "center",
                            padding: "45px 20px"
                        }}>
                            <h3>No trips available yet</h3>
                            <p style={{ color: "#64748b" }}>
                                Create your first trip and start planning!
                            </p>
                        </div>
                    ) : (
                        <div style={styles.tripGrid}>

                            {trips.map(trip => {

                                const budget = Number(trip.budget || 0);
                                const spent = getTripExpenses(trip._id);
                                const remaining = budget - spent;

                                const percentage = budget > 0
                                    ? (spent / budget) * 100
                                    : 0;

                                const progress = Math.min(
                                    Math.max(percentage, 0),
                                    100
                                );

                                return (
                                    <article
                                        key={trip._id}
                                        style={styles.tripCard}
                                    >

                                        <div style={{
                                            fontSize: "27px",
                                            marginBottom: "12px"
                                        }}>
                                            🌍
                                        </div>

                                        <h3 style={styles.tripTitle}>
                                            {trip.title}
                                        </h3>

                                        <p style={styles.detail}>
                                            📍 <strong>Destination:</strong>{" "}
                                            {trip.destination}
                                        </p>

                                        <p style={styles.detail}>
                                            📅 <strong>Start:</strong>{" "}
                                            {new Date(trip.startDate).toLocaleDateString()}
                                        </p>

                                        <p style={styles.detail}>
                                            📅 <strong>End:</strong>{" "}
                                            {new Date(trip.endDate).toLocaleDateString()}
                                        </p>

                                        <p style={styles.detail}>
                                            <strong>Description:</strong>{" "}
                                            {trip.description || "No description"}
                                        </p>

                                        <div style={styles.budgetBox}>

                                            <h4 style={{
                                                margin: "0 0 15px",
                                                color: "#172554"
                                            }}>
                                                💰 Budget Summary
                                            </h4>

                                            <p style={styles.detail}>
                                                Total Budget:{" "}
                                                <strong>₹{budget.toLocaleString("en-IN")}</strong>
                                            </p>

                                            <p style={styles.detail}>
                                                Total Expenses:{" "}
                                                <strong>₹{spent.toLocaleString("en-IN")}</strong>
                                            </p>

                                            <p style={{
                                                ...styles.detail,
                                                color: remaining < 0 ? "#dc2626" : "#16a34a",
                                                marginBottom: "5px"
                                            }}>
                                                Remaining:{" "}
                                                <strong>₹{remaining.toLocaleString("en-IN")}</strong>
                                            </p>

                                            <div style={styles.progressBackground}>
                                                <div style={{
                                                    height: "100%",
                                                    width: `${progress}%`,
                                                    background: percentage > 100
                                                        ? "#dc2626"
                                                        : "#16a34a",
                                                    borderRadius: "20px"
                                                }} />
                                            </div>

                                            <p style={{
                                                fontSize: "12px",
                                                color: "#64748b",
                                                margin: "7px 0 0"
                                            }}>
                                                {percentage.toFixed(1)}% budget spent
                                            </p>

                                        </div>

                                        <div style={styles.actions}>

                                            <button
                                                style={styles.edit}
                                                onClick={() =>
                                                    navigate(`/edit-trip/${trip._id}`)
                                                }
                                            >
                                                Edit Trip
                                            </button>

                                            <button
                                                style={{
                                                    ...styles.delete,
                                                    opacity: deletingId === trip._id ? 0.6 : 1
                                                }}
                                                disabled={deletingId === trip._id}
                                                onClick={() => handleDeleteTrip(trip._id)}
                                            >
                                                {deletingId === trip._id
                                                    ? "Deleting..."
                                                    : "Delete Trip"}
                                            </button>

                                        </div>

                                    </article>
                                );
                            })}

                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
