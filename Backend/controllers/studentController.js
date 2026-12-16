const Student = require("../models/Student.js");

// Create Student
const createStudent = async (req, res) => {
    try {
        const { name, email, age, marks, city, department } = req.body;

        if (!name || !email || !age || marks === undefined || !city || !department) {
            return res.status(400).json({
                message: "All student fields are required"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: "Student with this email already exists"
            });
        }

        const student = await Student.create({
            name,
            email,
            age,
            marks,
            city,
            department
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create student",
            error: error.message
        });
    }
};



// Get All Students with Search, Filter, Sort and Pagination
const getStudents = async (req, res) => {
    try {
        const {
            city,
            department,
            minMarks,
            minAge,
            maxAge,
            sort,
            page = 1,
            limit = 10
        } = req.query;

        const filter = {};

        // Filter by city
        if (city) {
            filter.city = city;
        }

        // Filter by department
        if (department) {
            filter.department = department;
        }

        // Filter by minimum marks
        if (minMarks) {
            filter.marks = {
                $gt: Number(minMarks)
            };
        }

        // Filter by age range
        if (minAge || maxAge) {
            filter.age = {};

            if (minAge) {
                filter.age.$gte = Number(minAge);
            }

            if (maxAge) {
                filter.age.$lte = Number(maxAge);
            }
        }

        // Pagination
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const skip = (pageNumber - 1) * limitNumber;

        // Sort by marks
        let sortOption = {};

        if (sort === "asc") {
            sortOption.marks = 1;
        } else if (sort === "desc") {
            sortOption.marks = -1;
        }

        // Get students
        const students = await Student.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limitNumber);

        // Get total matching students
        const totalStudents = await Student.countDocuments(filter);

        res.status(200).json({
            page: pageNumber,
            limit: limitNumber,
            totalStudents,
            totalPages: Math.ceil(totalStudents / limitNumber),
            students
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};



// Get Logged-in Student Profile
const getMyProfile = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.user.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student profile not found"
            });
        }

        res.status(200).json({
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch student profile",
            error: error.message
        });
    }
};



// Get Single Student
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch student",
            error: error.message
        });
    }
};



// Update Student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update student",
            error: error.message
        });
    }
};



// Delete Student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete student",
            error: error.message
        });
    }
};



module.exports = {
    createStudent,
    getStudents,
    getMyProfile,
    getStudentById,
    updateStudent,
    deleteStudent
};