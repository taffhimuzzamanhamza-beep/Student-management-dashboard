import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
    const navigate = useNavigate();

    const [user] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    // Admin data
    const [totalStudents, setTotalStudents] = useState(0);

    // Student data
    const [student, setStudent] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!user || !token) {
            navigate("/login");
            return;
        }

        // ==============================
        // STUDENT DASHBOARD
        // ==============================

        if (user.role === "student") {
            const fetchMyProfile = async () => {
                try {
                    const response = await api.get("/students/me");

                    setStudent(response.data.student);

                } catch (error) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to load your student profile."
                    );
                } finally {
                    setLoading(false);
                }
            };

            fetchMyProfile();

        } else {

            // ==============================
            // ADMIN DASHBOARD
            // ==============================

            const fetchStudentCount = async () => {
                try {
                    const response = await api.get("/students", {
                        params: {
                            page: 1,
                            limit: 1
                        }
                    });

                    setTotalStudents(
                        response.data.totalStudents
                    );

                } catch (error) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch student count."
                    );
                } finally {
                    setLoading(false);
                }
            };

            fetchStudentCount();
        }

    }, [navigate, user]);


    if (!user) {
        return (
            <div style={styles.loadingPage}>
                <h2>Loading...</h2>
            </div>
        );
    }


    return (
        <>
            <Navbar />

            <div style={styles.container}>

                {/* ================================= */}
                {/* STUDENT DASHBOARD */}
                {/* ================================= */}

                {user.role === "student" && (
                    <>

                        <div style={styles.header}>

                            <h1 style={styles.title}>
                                Student Dashboard
                            </h1>

                            <p style={styles.subtitle}>
                                Welcome back, {user.name}
                            </p>

                        </div>


                        {loading && (
                            <div style={styles.messageCard}>
                                <h3>
                                    Loading your profile...
                                </h3>
                            </div>
                        )}


                        {error && !loading && (
                            <div style={styles.errorCard}>
                                {error}
                            </div>
                        )}


                        {student && !loading && !error && (
                            <>

                                {/* Student Profile */}

                                <div style={styles.profileCard}>

                                    <h2 style={styles.sectionTitle}>
                                        My Profile
                                    </h2>


                                    <div style={styles.profileGrid}>

                                        {/* Name */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                Name
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.name}
                                            </strong>

                                        </div>


                                        {/* Email */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                Email
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.email}
                                            </strong>

                                        </div>


                                        {/* Age */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                Age
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.age}
                                            </strong>

                                        </div>


                                        {/* Marks */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                Marks
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.marks}
                                            </strong>

                                        </div>


                                        {/* City */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                City
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.city}
                                            </strong>

                                        </div>


                                        {/* Department */}

                                        <div style={styles.profileItem}>

                                            <span style={styles.infoLabel}>
                                                Department
                                            </span>

                                            <strong style={styles.infoValue}>
                                                {student.department}
                                            </strong>

                                        </div>

                                    </div>

                                </div>


                                {/* Student Quick Actions */}

                                <div style={styles.actionCard}>

                                    <h2 style={styles.actionTitle}>
                                        Quick Actions
                                    </h2>

                                    <div style={styles.actionGrid}>

                                        <button
                                            onClick={() =>
                                                navigate("/students")
                                            }
                                            style={styles.viewButton}
                                        >
                                            <span>
                                                View Students
                                            </span>
                                        </button>

                                    </div>

                                </div>


                            </>
                        )}

                    </>
                )}


                {/* ================================= */}
                {/* ADMIN DASHBOARD */}
                {/* ================================= */}

                {user.role === "admin" && (
                    <>

                        <div style={styles.header}>

                            <h1 style={styles.title}>
                                Admin Dashboard
                            </h1>

                            <p style={styles.subtitle}>
                                Welcome back, {user.name}
                            </p>

                        </div>

                        {error && !loading && (
                            <div style={styles.errorCard}>
                                {error}
                            </div>
                        )}


                        {/* Admin User Information */}

                        <div style={styles.userCard}>

                            <div>

                                <span style={styles.infoLabel}>
                                    Name
                                </span>

                                <strong style={styles.infoValue}>
                                    {user.name}
                                </strong>

                            </div>


                            <div>

                                <span style={styles.infoLabel}>
                                    Email
                                </span>

                                <strong style={styles.infoValue}>
                                    {user.email}
                                </strong>

                            </div>


                            <div>

                                <span style={styles.infoLabel}>
                                    Role
                                </span>

                                <span
                                    style={{
                                        ...styles.roleBadge,
                                        ...styles.adminBadge
                                    }}
                                >
                                    Admin
                                </span>

                            </div>

                        </div>


                        {/* Admin Statistics */}

                        <div style={styles.statsGrid}>

                            <div style={styles.statCard}>

                                <div style={styles.statIcon}>
                                </div>

                                <div>

                                    <p style={styles.statLabel}>
                                        Total Students
                                    </p>

                                    <h2 style={styles.statNumber}>
                                        {loading
                                            ? "..."
                                            : totalStudents}
                                    </h2>

                                </div>

                            </div>


                            <div style={styles.statCard}>

                                <div style={styles.statIcon}>
                                </div>

                                <div>

                                    <p style={styles.statLabel}>
                                        Your Role
                                    </p>

                                    <h2 style={styles.statNumber}>
                                        Admin
                                    </h2>

                                </div>

                            </div>

                        </div>


                        {/* Admin Quick Actions */}

                        <div style={styles.actionCard}>

                            <h2 style={styles.actionTitle}>
                                Quick Actions
                            </h2>

                            <div style={styles.actionGrid}>

                                <button
                                    onClick={() =>
                                        navigate("/students")
                                    }
                                    style={styles.viewButton}
                                >
                                    <span>
                                        View Students
                                    </span>
                                </button>


                                <button
                                    onClick={() =>
                                        navigate("/students/add")
                                    }
                                    style={styles.addButton}
                                >
                                    <span>
                                        Add Student
                                    </span>
                                </button>

                            </div>

                        </div>

                    </>
                )}

            </div>
        </>
    );
};


const styles = {

    container: {
        minHeight: "calc(100vh - 65px)",
        backgroundColor: "#f4f6f8",
        padding: "30px 20px"
    },


    loadingPage: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8"
    },


    header: {
        maxWidth: "1200px",
        margin: "0 auto 25px"
    },


    title: {
        margin: "0 0 6px",
        fontSize: "32px",
        color: "#111827"
    },


    subtitle: {
        margin: 0,
        color: "#6b7280",
        fontSize: "16px"
    },


    // Student Profile

    profileCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },


    sectionTitle: {
        marginTop: 0,
        marginBottom: "20px",
        color: "#111827"
    },


    profileGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "18px"
    },


    profileItem: {
        backgroundColor: "#f8fafc",
        padding: "18px",
        borderRadius: "8px",
        border: "1px solid #e5e7eb"
    },


    // Common User Information

    userCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffffff",
        padding: "22px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px"
    },


    infoLabel: {
        display: "block",
        color: "#6b7280",
        fontSize: "13px",
        marginBottom: "6px"
    },


    infoValue: {
        color: "#111827",
        fontSize: "16px"
    },


    roleBadge: {
        display: "inline-block",
        padding: "5px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600",
        textTransform: "capitalize"
    },


    adminBadge: {
        backgroundColor: "#dbeafe",
        color: "#1d4ed8"
    },


    // Statistics

    statsGrid: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
    },


    statCard: {
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: "18px"
    },


    statIcon: {
        fontSize: "35px"
    },


    statLabel: {
        margin: "0 0 5px",
        color: "#6b7280",
        fontSize: "14px"
    },


    statNumber: {
        margin: 0,
        fontSize: "28px",
        color: "#111827",
        textTransform: "capitalize"
    },


    // Quick Actions

    actionCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },


    actionTitle: {
        marginTop: 0,
        marginBottom: "20px"
    },


    actionGrid: {
        display: "flex",
        gap: "15px",
        flexWrap: "wrap"
    },


    viewButton: {
        flex: 1,
        minWidth: "200px",
        padding: "16px",
        border: "none",
        borderRadius: "7px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
    },


    addButton: {
        flex: 1,
        minWidth: "200px",
        padding: "16px",
        border: "none",
        borderRadius: "7px",
        backgroundColor: "#16a34a",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
    },


   
     // Messages

    messageCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },


    errorCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffe5e5",
        color: "#c62828",
        padding: "15px",
        borderRadius: "8px",
        textAlign: "center"
    }

};


export default Dashboard;