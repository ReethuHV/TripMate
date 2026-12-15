
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditTrip() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        title: "",
        destination: "",
        startDate: "",
        endDate: "",
        budget: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const fetchTrip = async () => {
            try {
                const token = sessionStorage.getItem("token");

                const response = await fetch("http://localhost:5000/api/trips", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    alert(data.message || "Unable to load trips.");
                    return;
                }

                const trip = data.trips.find(item => item._id === id);

                if (!trip) {
                    alert("Trip not found.");
                    navigate("/dashboard");
                    return;
                }

                setFormData({
                    title: trip.title || "",
                    destination: trip.destination || "",
                    startDate: trip.startDate?.slice(0, 10) || "",
                    endDate: trip.endDate?.slice(0, 10) || "",
                    budget: trip.budget ?? "",
                    description: trip.description || ""
                });

            } catch (error) {
                alert("Unable to connect to server.");
            } finally {
                setFetching(false);
            }
        };

        fetchTrip();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        if (new Date(formData.endDate) < new Date(formData.startDate)) {
            alert("End date cannot be before start date.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `http://localhost:5000/api/trips/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...formData,
                        budget: Number(formData.budget)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to update trip.");
                return;
            }

            alert("Trip updated successfully!");
            navigate("/dashboard");

        } catch (error) {
            alert("Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        page: {
            minHeight: "100vh",
            backgroundColor: "#f1f5f9",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "35px 20px",
            boxSizing: "border-box",
            fontFamily: "Arial, sans-serif"
        },
        card: {
            width: "100%",
            maxWidth: "720px",
            backgroundColor: "#ffffff",
            padding: "35px",
            borderRadius: "14px",
            boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
            boxSizing: "border-box"
        },
        heading: {
            textAlign: "center",
            marginBottom: "30px"
        },
        grid: {
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "22px"
        },
        field: {
            display: "flex",
            flexDirection: "column",
            gap: "9px",
            minWidth: 0
        },
        label: {
            fontSize: "14px",
            fontWeight: "600",
            color: "#334155"
        },
        input: {
            width: "100%",
            height: "44px",
            padding: "10px 12px",
            border: "1px solid #cbd5e1",
            borderRadius: "7px",
            fontSize: "14px",
            boxSizing: "border-box",
            backgroundColor: "#fff"
        },
        textarea: {
            width: "100%",
            padding: "12px",
            border: "1px solid #cbd5e1",
            borderRadius: "7px",
            fontSize: "14px",
            boxSizing: "border-box",
            resize: "vertical",
            fontFamily: "Arial, sans-serif"
        },
        full: {
            gridColumn: "1 / -1"
        },
        buttons: {
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginTop: "28px"
        },
        button: {
            padding: "12px 30px",
            border: "none",
            borderRadius: "7px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer"
        }
    };

    if (fetching) {
        return (
            <div style={styles.page}>
                <h2>Loading trip details...</h2>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <div style={styles.card}>

                <div style={styles.heading}>
                    <div style={{ fontSize: "38px" }}>✈️</div>
                    <h1 style={{ color: "#172554", margin: "10px 0" }}>
                        Edit Your Trip
                    </h1>
                    <p style={{ color: "#64748b", margin: 0 }}>
                        Update your travel details with TripMate
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={styles.grid}>

                        <div style={styles.field}>
                            <label style={styles.label}>Trip Title</label>
                            <input
                                style={styles.input}
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.field}>
                            <label style={styles.label}>Destination</label>
                            <input
                                style={styles.input}
                                name="destination"
                                value={formData.destination}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.field}>
                            <label style={styles.label}>Start Date</label>
                            <input
                                style={styles.input}
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.field}>
                            <label style={styles.label}>End Date</label>
                            <input
                                style={styles.input}
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                min={formData.startDate}
                                required
                            />
                        </div>

                        <div style={{ ...styles.field, ...styles.full }}>
                            <label style={styles.label}>Budget (₹)</label>
                            <input
                                style={styles.input}
                                type="number"
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                                min="1"
                                required
                            />
                        </div>

                        <div style={{ ...styles.field, ...styles.full }}>
                            <label style={styles.label}>Description</label>
                            <textarea
                                style={styles.textarea}
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>

                    </div>

                    <div style={styles.buttons}>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                ...styles.button,
                                backgroundColor: "#2563eb",
                                color: "white",
                                opacity: loading ? 0.6 : 1
                            }}
                        >
                            {loading ? "Updating..." : "Update Trip"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            style={{
                                ...styles.button,
                                backgroundColor: "#e2e8f0",
                                color: "#334155"
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}

export default EditTrip;
