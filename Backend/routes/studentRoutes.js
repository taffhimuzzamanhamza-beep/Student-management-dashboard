const express = require("express");

const {
    createStudent,
    getStudents,
    getMyProfile,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController.js");


const protect = require("../middleware/authMiddleware.js");
const authorizeRoles = require("../middleware/roleMiddleware.js");


const router = express.Router();


// Admin can create
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createStudent
);


// Admin and Student can view their own profile
// IMPORTANT: /me must come before /:id
router.get(
    "/me",
    protect,
    getMyProfile
);


// Admin and Student can view all students
router.get(
    "/",
    protect,
    getStudents
);


// Admin and Student can view single student
router.get(
    "/:id",
    protect,
    getStudentById
);


// Admin can update
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateStudent
);


// Admin can delete
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteStudent
);


module.exports = router;