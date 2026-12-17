import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Students = ({ adminPage = false }) => {
    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [filters, setFilters] = useState({
        city: "",
        department: "",
        minMarks: "",
        minAge: "",
        maxAge: "",
        sort: ""
    });

    const [page, setPage] = useState(1);
    const limit = adminPage ? 10 : 2;
    const [totalPages, setTotalPages] = useState(1);
    const [totalStudents, setTotalStudents] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    const isAdmin = user?.role === "admin";

    const fetchStudents = async (currentPage = page) => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page: currentPage,
                limit: limit
            };

            if (filters.city) {
                params.city = filters.city;
            }

            if (filters.department) {
                params.department = filters.department;
            }

            if (filters.minMarks) {
                params.minMarks = filters.minMarks;
            }

            if (filters.minAge) {
                params.minAge = filters.minAge;
            }

            if (filters.maxAge) {
                params.maxAge = filters.maxAge;
            }

            if (filters.sort) {
                params.sort = filters.sort;
            }

            const response = await api.get("/students", {
                params
            });

            setStudents(response.data.students);
            setTotalPages(response.data.totalPages);
            setTotalStudents(response.data.totalStudents);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch students."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const loadInitialStudents = async () => {
            try {
                const response = await api.get("/students", {
                    params: {
                        page: 1,
                        limit
                    }
                });

                if (isMounted) {
                    setStudents(response.data.students);
                    setTotalPages(response.data.totalPages);
                    setTotalStudents(response.data.totalStudents);
                }
            } catch (error) {
                if (isMounted) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch students."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadInitialStudents();

        return () => {
            isMounted = false;
        };
    }, [limit]);

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleApplyFilters = () => {
        setPage(1);
        fetchStudents(1);
    };

    const handleClearFilters = () => {
        const emptyFilters = {
            city: "",
            department: "",
            minMarks: "",
            minAge: "",
            maxAge: "",
            sort: ""
        };

        setFilters(emptyFilters);
        setPage(1);

        setTimeout(() => {
            fetchStudents(1);
        }, 0);
    };

    const handlePrevious = () => {
        if (page > 1) {
            const newPage = page - 1;

            setPage(newPage);
            fetchStudents(newPage);
        }
    };

    const handleNext = () => {
        if (page < totalPages) {
            const newPage = page + 1;

            setPage(newPage);
            fetchStudents(newPage);
        }
    };

    const handleDelete = async (studentId, studentName) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${studentName}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await api.delete(`/students/${studentId}`);

            alert("Student deleted successfully!");

            const nextPage = students.length === 1 && page > 1
                ? page - 1
                : page;

            if (nextPage !== page) {
                setPage(nextPage);
            }

            fetchStudents(nextPage);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to delete student."
            );
        }
    };

    return (
        <>
            {/* Navbar */}
            <Navbar />

            <div style={styles.container}>

                {/* Header */}
                <div style={styles.header}>

                    <div>
                        <h1 style={styles.title}>
                            {adminPage ? "Admin Panel" : "Students"}
                        </h1>

                        <p style={styles.subtitle}>
                            {adminPage
                                ? "Manage student records, academic details, and enrollment."
                                : "Search, filter and manage student records"}
                        </p>
                    </div>

                    <div style={styles.headerButtons}>

                        {isAdmin && (
                            <button
                                onClick={() => navigate("/students/add")}
                                style={styles.addButton}
                            >
                                + Add Student
                            </button>
                        )}

                        <button
                            onClick={() => fetchStudents(page)}
                            style={styles.refreshButton}
                        >
                            Refresh
                        </button>

                    </div>

                </div>

                {adminPage && (
                    <div style={styles.adminOverview}>
                        <div style={styles.adminStat}>
                            <span style={styles.adminStatLabel}>
                                Total students
                            </span>
                            <strong style={styles.adminStatValue}>
                                {loading ? "..." : totalStudents}
                            </strong>
                        </div>
                        <div style={styles.adminStat}>
                            <span style={styles.adminStatLabel}>
                                Records on this page
                            </span>
                            <strong style={styles.adminStatValue}>
                                {loading ? "..." : students.length}
                            </strong>
                        </div>
                        <div style={styles.adminStat}>
                            <span style={styles.adminStatLabel}>
                                Current page
                            </span>
                            <strong style={styles.adminStatValue}>
                                {page} / {Math.max(totalPages, 1)}
                            </strong>
                        </div>
                    </div>
                )}

                {/* Filters */}
                <div style={styles.filterCard}>

                    <h2 style={styles.filterTitle}>
                        Search & Filters
                    </h2>

                    <div style={styles.filterGrid}>

                        {/* City */}
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                City
                            </label>

                            <input
                                type="text"
                                name="city"
                                placeholder="e.g. Patna"
                                value={filters.city}
                                onChange={handleChange}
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
                                placeholder="e.g. Computer Science"
                                value={filters.department}
                                onChange={handleChange}
                                style={styles.input}
                            />
                        </div>

                        {/* Minimum Marks */}
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                Minimum Marks
                            </label>

                            <input
                                type="number"
                                name="minMarks"
                                placeholder="e.g. 80"
                                value={filters.minMarks}
                                onChange={handleChange}
                                min="0"
                                max="100"
                                style={styles.input}
                            />
                        </div>

                        {/* Minimum Age */}
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                Minimum Age
                            </label>

                            <input
                                type="number"
                                name="minAge"
                                placeholder="e.g. 20"
                                value={filters.minAge}
                                onChange={handleChange}
                                min="1"
                                style={styles.input}
                            />
                        </div>

                        {/* Maximum Age */}
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                Maximum Age
                            </label>

                            <input
                                type="number"
                                name="maxAge"
                                placeholder="e.g. 25"
                                value={filters.maxAge}
                                onChange={handleChange}
                                min="1"
                                style={styles.input}
                            />
                        </div>

                        {/* Sort */}
                        <div style={styles.formGroup}>
                            <label style={styles.label}>
                                Sort by Marks
                            </label>

                            <select
                                name="sort"
                                value={filters.sort}
                                onChange={handleChange}
                                style={styles.input}
                            >
                                <option value="">
                                    Default
                                </option>

                                <option value="asc">
                                    Lowest to Highest
                                </option>

                                <option value="desc">
                                    Highest to Lowest
                                </option>
                            </select>
                        </div>

                    </div>

                    <div style={styles.filterButtons}>

                        <button
                            onClick={handleApplyFilters}
                            style={styles.applyButton}
                        >
                            Apply Filters
                        </button>

                        <button
                            onClick={handleClearFilters}
                            style={styles.clearButton}
                        >
                            Clear Filters
                        </button>

                    </div>

                </div>

                {/* Error */}
                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading ? (
                    <div style={styles.loading}>
                        <h2>Loading students...</h2>
                    </div>
                ) : students.length === 0 ? (
                    <div style={styles.empty}>
                        <h3>No students found</h3>

                        <p>
                            Try changing your search or filter values.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Student Count */}
                        {!adminPage && (
                            <div style={styles.count}>
                                Total Students: <strong>{totalStudents}</strong>
                            </div>
                        )}

                        {/* Students Table */}
                        <div style={styles.tableContainer}>

                            <table style={styles.table}>

                                <thead>
                                    <tr>
                                        <th style={styles.th}>Name</th>
                                        <th style={styles.th}>Email</th>
                                        <th style={styles.th}>Age</th>
                                        <th style={styles.th}>Marks</th>
                                        <th style={styles.th}>City</th>
                                        <th style={styles.th}>Department</th>

                                        {isAdmin && (
                                            <th style={styles.th}>
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody>

                                    {students.map((student) => (
                                        <tr key={student._id}>

                                            <td style={styles.td}>
                                                {student.name}
                                            </td>

                                            <td style={styles.td}>
                                                {student.email}
                                            </td>

                                            <td style={styles.td}>
                                                {student.age}
                                            </td>

                                            <td style={styles.td}>
                                                {student.marks}
                                            </td>

                                            <td style={styles.td}>
                                                {student.city}
                                            </td>

                                            <td style={styles.td}>
                                                {student.department}
                                            </td>

                                            {isAdmin && (
                                                <td style={styles.td}>

                                                    <div style={styles.actionButtons}>

                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    `/students/edit/${student._id}`
                                                                )
                                                            }
                                                            style={styles.editButton}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(
                                                                    student._id,
                                                                    student.name
                                                                )
                                                            }
                                                            style={styles.deleteButton}
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>
                                            )}

                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>

                        {/* Pagination */}
                        <div style={styles.pagination}>

                            <button
                                onClick={handlePrevious}
                                disabled={page === 1}
                                style={{
                                    ...styles.pageButton,
                                    ...(page === 1
                                        ? styles.disabledButton
                                        : {})
                                }}
                            >
                                ← Previous
                            </button>

                            <span style={styles.pageInfo}>
                                Page <strong>{page}</strong> of{" "}
                                <strong>{totalPages}</strong>
                            </span>

                            <button
                                onClick={handleNext}
                                disabled={page === totalPages}
                                style={{
                                    ...styles.pageButton,
                                    ...(page === totalPages
                                        ? styles.disabledButton
                                        : {})
                                }}
                            >
                                Next →
                            </button>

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
        padding: "30px"
    },

    header: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px"
    },

    title: {
        margin: "0 0 5px",
        fontSize: "32px"
    },

    subtitle: {
        margin: 0,
        color: "#666"
    },

    adminOverview: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px"
    },

    adminStat: {
        padding: "20px",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },

    adminStatLabel: {
        color: "#6b7280",
        fontSize: "14px"
    },

    adminStatValue: {
        color: "#111827",
        fontSize: "26px"
    },

    headerButtons: {
        display: "flex",
        gap: "10px"
    },

    addButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#16a34a",
        color: "#ffffff",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer"
    },

    refreshButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer"
    },

    filterCard: {
        maxWidth: "1200px",
        margin: "0 auto 25px",
        backgroundColor: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },

    filterTitle: {
        marginTop: 0,
        marginBottom: "20px"
    },

    filterGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "18px"
    },

    formGroup: {
        display: "flex",
        flexDirection: "column"
    },

    label: {
        marginBottom: "7px",
        fontWeight: "600",
        color: "#333"
    },

    input: {
        width: "100%",
        padding: "11px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box",
        backgroundColor: "#ffffff"
    },

    filterButtons: {
        display: "flex",
        gap: "12px",
        marginTop: "22px"
    },

    applyButton: {
        padding: "11px 20px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer"
    },

    clearButton: {
        padding: "11px 20px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        backgroundColor: "#ffffff",
        color: "#333",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer"
    },

    error: {
        maxWidth: "1200px",
        margin: "0 auto 20px",
        padding: "12px",
        borderRadius: "6px",
        backgroundColor: "#ffe5e5",
        color: "#c62828",
        textAlign: "center"
    },

    loading: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        textAlign: "center"
    },

    empty: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },

    count: {
        maxWidth: "1200px",
        margin: "0 auto 12px",
        color: "#555",
        fontSize: "15px"
    },

    tableContainer: {
        maxWidth: "1200px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        overflowX: "auto",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        minWidth: "1050px"
    },

    th: {
        backgroundColor: "#2563eb",
        color: "#ffffff",
        padding: "14px",
        textAlign: "left",
        fontWeight: "600"
    },

    td: {
        padding: "14px",
        borderBottom: "1px solid #e5e7eb",
        color: "#333"
    },

    actionButtons: {
        display: "flex",
        gap: "8px"
    },

    editButton: {
        padding: "7px 12px",
        border: "none",
        borderRadius: "5px",
        backgroundColor: "#f59e0b",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer"
    },

    deleteButton: {
        padding: "7px 12px",
        border: "none",
        borderRadius: "5px",
        backgroundColor: "#dc2626",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer"
    },

    pagination: {
        maxWidth: "1200px",
        margin: "20px auto 0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px"
    },

    pageButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "6px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer"
    },

    disabledButton: {
        backgroundColor: "#cbd5e1",
        cursor: "not-allowed"
    },

    pageInfo: {
        fontSize: "15px",
        color: "#444"
    }
};

export default Students;