import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    if (!user) {
        return null;
    }

    return (
        <nav style={styles.navbar}>

            <div style={styles.container}>

                {/* Logo */}
                <div
                    style={styles.logo}
                    onClick={() => navigate("/dashboard")}
                >
                    Student Management System
                </div>

                {/* Navigation */}
                <div style={styles.navLinks}>

                    {user.role === "admin" && (
                        <button
                            onClick={() => navigate("/admin")}
                            style={styles.adminButton}
                        >
                            Admin Panel
                        </button>
                    )}

                    <button
                        onClick={() => navigate("/dashboard")}
                        style={styles.navButton}
                    >
                        Dashboard
                    </button>

                    <button
                        onClick={() => navigate("/students")}
                        style={styles.navButton}
                    >
                        Students
                    </button>

                    {user.role === "admin" && (
                        <button
                            onClick={() => navigate("/students/add")}
                            style={styles.addButton}
                        >
                            + Add Student
                        </button>
                    )}

                    <button
                        onClick={handleLogout}
                        style={styles.logoutButton}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>
    );
};

const styles = {
    navbar: {
        backgroundColor: "#111827",
        color: "#ffffff",
        padding: "14px 30px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)"
    },

    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px"
    },

    logo: {
        fontSize: "20px",
        fontWeight: "700",
        cursor: "pointer"
    },

    navLinks: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap"
    },

    navButton: {
        padding: "8px 12px",
        border: "none",
        backgroundColor: "transparent",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        borderRadius: "5px"
    },

    adminButton: {
        padding: "8px 12px",
        border: "none",
        backgroundColor: "#7c3aed",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        borderRadius: "5px"
    },

    addButton: {
        padding: "8px 12px",
        border: "none",
        backgroundColor: "#16a34a",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        borderRadius: "5px"
    },

    logoutButton: {
        padding: "8px 12px",
        border: "none",
        backgroundColor: "#dc2626",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        borderRadius: "5px"
    }
};

export default Navbar;