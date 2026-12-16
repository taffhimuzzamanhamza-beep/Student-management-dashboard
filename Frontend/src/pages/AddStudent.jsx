import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

const AddStudent = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        marks: "",
        city: "",
        department: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await api.post("/students", {
                ...formData,
                age: Number(formData.age),
                marks: Number(formData.marks)
            });

            setSuccess("Student added successfully!");

            setTimeout(() => {
                navigate("/students");
            }, 1000);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to add student."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
        <Navbar />
        <div style={styles.container}>
            <div style={styles.card}>

                <h1 style={styles.title}>
                    Add New Student
                </h1>

                <p style={styles.subtitle}>
                    Enter student information
                </p>

                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={styles.success}>
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter student name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    {/* Email */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter student email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    {/* Age */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Age
                        </label>

                        <input
                            type="number"
                            name="age"
                            placeholder="Enter age"
                            value={formData.age}
                            onChange={handleChange}
                            min="1"
                            required
                            style={styles.input}
                        />
                    </div>

                    {/* Marks */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Marks
                        </label>

                        <input
                            type="number"
                            name="marks"
                            placeholder="Enter marks"
                            value={formData.marks}
                            onChange={handleChange}
                            min="0"
                            max="100"
                            required
                            style={styles.input}
                        />
                    </div>

                    {/* City */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            City
                        </label>

                        <input
                            type="text"
                            name="city"
                            placeholder="Enter city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    {/* Department */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Department
                        </label>

                        <input
                            type="text"
                            name="department"
                            placeholder="Enter department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.buttons}>

                        <button
                            type="submit"
                            disabled={loading}
                            style={styles.addButton}
                        >
                            {loading ? "Adding..." : "Add Student"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/students")}
                            style={styles.cancelButton}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>
        </div>
        </>
    );
};

const styles = {
    container: {
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
    },

    card: {
        width: "100%",
        maxWidth: "600px",
        backgroundColor: "#ffffff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
    },

    title: {
        textAlign: "center",
        marginBottom: "8px",
        fontSize: "30px"
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: "25px"
    },

    formGroup: {
        marginBottom: "18px"
    },

    label: {
        display: "block",
        marginBottom: "7px",
        fontWeight: "600",
        color: "#333"
    },

    input: {
        width: "100%",
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        fontSize: "15px",
        boxSizing: "border-box"
    },

    error: {
        backgroundColor: "#ffe5e5",
        color: "#c62828",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "18px",
        textAlign: "center"
    },

    success: {
        backgroundColor: "#e6f7e6",
        color: "#2e7d32",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "18px",
        textAlign: "center"
    },

    buttons: {
        display: "flex",
        gap: "12px",
        marginTop: "25px"
    },

    addButton: {
        flex: 1,
        padding: "12px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
    },

    cancelButton: {
        flex: 1,
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        backgroundColor: "#ffffff",
        color: "#333",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
    }
};

export default AddStudent;