
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Expenses() {
    const [trips, setTrips] = useState([]);
    const [expenses, setExpenses] = useState([]);

    const [trip, setTrip] = useState("");
    const [category, setCategory] = useState("Food");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");

    const loadData = async () => {
        try {
            const tripResponse = await fetch(
                "http://localhost:5000/api/trips",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const tripData = await tripResponse.json();

            if (!tripResponse.ok) {
                throw new Error(tripData.message || "Unable to load trips");
            }

            setTrips(
                Array.isArray(tripData)
                    ? tripData
                    : Array.isArray(tripData.trips)
                        ? tripData.trips
                        : []
            );

            const expenseResponse = await fetch(
                "http://localhost:5000/api/expenses",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const expenseData = await expenseResponse.json();

            if (!expenseResponse.ok) {
                throw new Error(expenseData.message || "Unable to load expenses");
            }

            setExpenses(Array.isArray(expenseData) ? expenseData : []);

        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        loadData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!trip || !amount || Number(amount) <= 0) {
            alert("Please select a trip and enter a valid amount");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/expenses",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        trip,
                        category,
                        amount: Number(amount),
                        description
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add expense");
            }

            alert("Expense added successfully!");

            setAmount("");
            setDescription("");

            await loadData();

        } catch (error) {
            alert(error.message);
        }
    };

    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
    );

    return (
        <div style={styles.page}>

            <div style={styles.container}>

                <button
                    onClick={() => navigate("/dashboard")}
                    style={styles.backButton}
                >
                    ← Back to Dashboard
                </button>

                <h1 style={styles.heading}>Manage Expenses</h1>

                <p style={styles.subtitle}>
                    Track your travel expenses easily.
                </p>

                <div style={styles.summaryCard}>
                    <p>Total Expenses</p>
                    <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>

                    <h2>Add New Expense</h2>

                    <label>Select Trip</label>
                    <select
                        value={trip}
                        onChange={(e) => setTrip(e.target.value)}
                        required
                        style={styles.input}
                    >
                        <option value="">Choose a trip</option>

                        {trips.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.title} - {item.destination}
                            </option>
                        ))}
                    </select>

                    {trips.length === 0 && (
                        <p style={styles.warning}>
                            No trips found. Please create a trip first.
                        </p>
                    )}

                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={styles.input}
                    >
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0.01"
                        step="0.01"
                        required
                        style={styles.input}
                    />

                    <label>Description (Optional)</label>
                    <input
                        type="text"
                        placeholder="Enter expense details"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={styles.input}
                    />

                    <button
                        type="submit"
                        disabled={trips.length === 0}
                        style={{
                            ...styles.submitButton,
                            opacity: trips.length === 0 ? 0.5 : 1
                        }}
                    >
                        Add Expense
                    </button>

                </form>

                <h2 style={styles.listHeading}>My Expenses</h2>

                {loading ? (
                    <p>Loading expenses...</p>
                ) : expenses.length === 0 ? (
                    <p>No expenses added yet.</p>
                ) : (
                    <div style={styles.expenseList}>
                        {expenses.map((expense) => (
                            <div key={expense._id} style={styles.expenseCard}>

                                <div>
                                    <h3>{expense.category}</h3>
                                    <p>
                                        Trip: {expense.trip?.title || "Trip"}
                                    </p>
                                    <p>
                                        {expense.description || "No description"}
                                    </p>
                                </div>

                                <h3 style={styles.expenseAmount}>
                                    ₹{Number(expense.amount).toLocaleString("en-IN")}
                                </h3>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        background: "#f5f7fb",
        fontFamily: "Arial, sans-serif",
        padding: "30px 15px",
        boxSizing: "border-box"
    },
    container: {
        maxWidth: "750px",
        margin: "0 auto"
    },
    backButton: {
        background: "transparent",
        border: "none",
        color: "#2563eb",
        fontSize: "15px",
        cursor: "pointer",
        marginBottom: "20px"
    },
    heading: {
        textAlign: "center",
        color: "#172554",
        marginBottom: "8px"
    },
    subtitle: {
        textAlign: "center",
        color: "#64748b",
        marginBottom: "25px"
    },
    summaryCard: {
        background: "#ffffff",
        padding: "18px 25px",
        borderRadius: "12px",
        marginBottom: "22px",
        textAlign: "center",
        border: "1px solid #e5eaf1"
    },
    form: {
        background: "#ffffff",
        padding: "28px",
        borderRadius: "12px",
        boxShadow: "0 3px 12px rgba(15,23,42,0.05)",
        display: "grid",
        gap: "13px",
        boxSizing: "border-box"
    },
    input: {
        width: "100%",
        padding: "12px",
        border: "1px solid #cbd5e1",
        borderRadius: "7px",
        fontSize: "15px",
        boxSizing: "border-box"
    },
    warning: {
        color: "#dc2626",
        fontSize: "13px"
    },
    submitButton: {
        padding: "13px",
        background: "#2563eb",
        color: "#ffffff",
        border: "none",
        borderRadius: "7px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        marginTop: "8px"
    },
    listHeading: {
        marginTop: "35px",
        color: "#172554"
    },
    expenseList: {
        display: "grid",
        gap: "13px"
    },
    expenseCard: {
        background: "#ffffff",
        padding: "18px",
        borderRadius: "10px",
        border: "1px solid #e5eaf1",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px",
        flexWrap: "wrap"
    },
    expenseAmount: {
        color: "#2563eb",
        whiteSpace: "nowrap"
    }
};

export default Expenses;
