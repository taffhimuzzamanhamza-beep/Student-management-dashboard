import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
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
        setLoading(true);

        try {
            const response = await api.post("/auth/login", formData);

            // Save JWT token
            localStorage.setItem("token", response.data.token);

            // Save logged-in user
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate(
                response.data.user.role === "admin"
                    ? "/admin"
                    : "/dashboard"
            );

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <h1 style={styles.title}>
                    Student Management System
                </h1>

                <p style={styles.subtitle}>
                    Login to your account
                </p>

                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            style={styles.input}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={styles.button}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p style={styles.registerText}>
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        style={styles.link}
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
};


const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        padding: "20px"
    },

    card: {
        width: "100%",
        maxWidth: "420px",
        backgroundColor: "#ffffff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
    },

    title: {
        textAlign: "center",
        marginBottom: "8px",
        fontSize: "26px"
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: "25px"
    },

    error: {
        backgroundColor: "#ffe5e5",
        color: "#c62828",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "15px",
        textAlign: "center"
    },

    formGroup: {
        marginBottom: "18px"
    },

    label: {
        display: "block",
        marginBottom: "6px",
        fontWeight: "600"
    },

    input: {
        width: "100%",
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        fontSize: "15px",
        boxSizing: "border-box"
    },

    button: {
        width: "100%",
        padding: "12px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
    },

    registerText: {
        textAlign: "center",
        marginTop: "20px",
        color: "#555"
    },

    link: {
        color: "#2563eb",
        textDecoration: "none",
        fontWeight: "600"
    }
};


export default Login;