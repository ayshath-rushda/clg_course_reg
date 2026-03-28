import express from "express";
import { College } from "../models/College.js";
import { Dept } from "../models/Dept.js";
import { Course } from "../models/Course.js";
import { Student } from "../models/Student.js";
import { Enrollment } from "../models/Enrollment.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const [collegeCount, departmentCount, courseCount, studentCount, enrollmentCount] = await Promise.all([
            College.countDocuments(),
            Dept.countDocuments(),
            Course.countDocuments(),
            Student.countDocuments(),
            Enrollment.countDocuments(),
        ]);

        res.render("home", {
            title: "Campus Command",
            counts: {
                collegeCount,
                departmentCount,
                courseCount,
                studentCount,
                enrollmentCount,
            },
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("home", {
            title: "Campus Command",
            counts: {
                collegeCount: 0,
                departmentCount: 0,
                courseCount: 0,
                studentCount: 0,
                enrollmentCount: 0,
            },
            error: error.message,
        });
    }
});

router.get("/ui/colleges", async (req, res) => {
    try {
        const colleges = await College.find().sort({ createdAt: -1 }).lean();
        res.render("colleges/index", {
            title: "Colleges",
            colleges,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("colleges/index", {
            title: "Colleges",
            colleges: [],
            error: error.message,
        });
    }
});

router.post("/ui/colleges", async (req, res) => {
    try {
        await College.create(req.body);
        res.redirect("/ui/colleges?message=College created");
    } catch (error) {
        res.redirect(`/ui/colleges?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/colleges/:id/edit", async (req, res) => {
    try {
        const college = await College.findById(req.params.id).lean();
        if (!college) {
            return res.redirect("/ui/colleges?error=College not found");
        }
        res.render("colleges/edit", {
            title: "Edit College",
            college,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.redirect(`/ui/colleges?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/colleges/:id/update", async (req, res) => {
    try {
        await College.findByIdAndUpdate(req.params.id, req.body, {
            runValidators: true,
            new: true,
        });
        res.redirect("/ui/colleges?message=College updated");
    } catch (error) {
        res.redirect(`/ui/colleges/${req.params.id}/edit?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/colleges/:id/delete", async (req, res) => {
    try {
        await College.findByIdAndDelete(req.params.id);
        res.redirect("/ui/colleges?message=College deleted");
    } catch (error) {
        res.redirect(`/ui/colleges?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/departments", async (req, res) => {
    try {
        const [departments, colleges] = await Promise.all([
            Dept.find().populate("college").sort({ createdAt: -1 }).lean(),
            College.find().sort({ name: 1 }).lean(),
        ]);

        res.render("departments/index", {
            title: "Departments",
            departments,
            colleges,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("departments/index", {
            title: "Departments",
            departments: [],
            colleges: [],
            error: error.message,
        });
    }
});

router.post("/ui/departments", async (req, res) => {
    try {
        await Dept.create(req.body);
        res.redirect("/ui/departments?message=Department created");
    } catch (error) {
        res.redirect(`/ui/departments?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/departments/:id/edit", async (req, res) => {
    try {
        const [department, colleges] = await Promise.all([
            Dept.findById(req.params.id).lean(),
            College.find().sort({ name: 1 }).lean(),
        ]);

        if (!department) {
            return res.redirect("/ui/departments?error=Department not found");
        }

        res.render("departments/edit", {
            title: "Edit Department",
            department,
            colleges,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.redirect(`/ui/departments?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/departments/:id/update", async (req, res) => {
    try {
        await Dept.findByIdAndUpdate(req.params.id, req.body, {
            runValidators: true,
            new: true,
        });
        res.redirect("/ui/departments?message=Department updated");
    } catch (error) {
        res.redirect(`/ui/departments/${req.params.id}/edit?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/departments/:id/delete", async (req, res) => {
    try {
        await Dept.findByIdAndDelete(req.params.id);
        res.redirect("/ui/departments?message=Department deleted");
    } catch (error) {
        res.redirect(`/ui/departments?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/courses", async (req, res) => {
    try {
        const [courses, departments, facultyOptions] = await Promise.all([
            Course.find().populate("dept").sort({ createdAt: -1 }).lean(),
            Dept.find().sort({ name: 1 }).lean(),
            Dept.distinct("faculty", { faculty: { $nin: [null, ""] } }),
        ]);

        res.render("courses/index", {
            title: "Courses",
            courses,
            departments,
            facultyOptions: facultyOptions.sort((a, b) => a.localeCompare(b)),
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("courses/index", {
            title: "Courses",
            courses: [],
            departments: [],
            facultyOptions: [],
            error: error.message,
        });
    }
});

router.post("/ui/courses", async (req, res) => {
    try {
        await Course.create(req.body);
        res.redirect("/ui/courses?message=Course created");
    } catch (error) {
        res.redirect(`/ui/courses?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/courses/:id/edit", async (req, res) => {
    try {
        const [course, departments, facultyOptions] = await Promise.all([
            Course.findById(req.params.id).lean(),
            Dept.find().sort({ name: 1 }).lean(),
            Dept.distinct("faculty", { faculty: { $nin: [null, ""] } }),
        ]);

        if (!course) {
            return res.redirect("/ui/courses?error=Course not found");
        }

        res.render("courses/edit", {
            title: "Edit Course",
            course,
            departments,
            facultyOptions: facultyOptions.sort((a, b) => a.localeCompare(b)),
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.redirect(`/ui/courses?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/courses/:id/update", async (req, res) => {
    try {
        await Course.findByIdAndUpdate(req.params.id, req.body, {
            runValidators: true,
            new: true,
        });
        res.redirect("/ui/courses?message=Course updated");
    } catch (error) {
        res.redirect(`/ui/courses/${req.params.id}/edit?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/courses/:id/delete", async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.redirect("/ui/courses?message=Course deleted");
    } catch (error) {
        res.redirect(`/ui/courses?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/students", async (req, res) => {
    try {
        const [students, departments, courses] = await Promise.all([
            Student.find().populate("dept").populate("faculty").populate("courses").sort({ createdAt: -1 }).lean(),
            Dept.find().sort({ name: 1 }).lean(),
            Course.find().sort({ name: 1 }).lean(),
        ]);

        res.render("students/index", {
            title: "Students",
            students,
            departments,
            courses,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("students/index", {
            title: "Students",
            students: [],
            departments: [],
            courses: [],
            error: error.message,
        });
    }
});

router.post("/ui/students", async (req, res) => {
    try {
        const payload = {
            ...req.body,
            courses: req.body.courses ? [].concat(req.body.courses) : [],
        };
        await Student.create(payload);
        res.redirect("/ui/students?message=Student created");
    } catch (error) {
        res.redirect(`/ui/students?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/students/:id/edit", async (req, res) => {
    try {
        const [student, departments, courses] = await Promise.all([
            Student.findById(req.params.id).lean(),
            Dept.find().sort({ name: 1 }).lean(),
            Course.find().sort({ name: 1 }).lean(),
        ]);

        if (!student) {
            return res.redirect("/ui/students?error=Student not found");
        }

        res.render("students/edit", {
            title: "Edit Student",
            student,
            departments,
            courses,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.redirect(`/ui/students?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/students/:id/update", async (req, res) => {
    try {
        const payload = {
            ...req.body,
            courses: req.body.courses ? [].concat(req.body.courses) : [],
        };

        await Student.findByIdAndUpdate(req.params.id, payload, {
            runValidators: true,
            new: true,
        });
        res.redirect("/ui/students?message=Student updated");
    } catch (error) {
        res.redirect(`/ui/students/${req.params.id}/edit?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/students/:id/delete", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect("/ui/students?message=Student deleted");
    } catch (error) {
        res.redirect(`/ui/students?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/enrollments", async (req, res) => {
    try {
        const [enrollments, students, courses] = await Promise.all([
            Enrollment.find().populate("student").populate("course").sort({ createdAt: -1 }).lean(),
            Student.find().sort({ name: 1 }).lean(),
            Course.find().sort({ name: 1 }).lean(),
        ]);

        res.render("enrollments/index", {
            title: "Enrollments",
            enrollments,
            students,
            courses,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.status(500).render("enrollments/index", {
            title: "Enrollments",
            enrollments: [],
            students: [],
            courses: [],
            error: error.message,
        });
    }
});

router.post("/ui/enrollments", async (req, res) => {
    try {
        await Enrollment.create(req.body);
        res.redirect("/ui/enrollments?message=Enrollment created");
    } catch (error) {
        res.redirect(`/ui/enrollments?error=${encodeURIComponent(error.message)}`);
    }
});

router.get("/ui/enrollments/:id/edit", async (req, res) => {
    try {
        const [enrollment, students, courses] = await Promise.all([
            Enrollment.findById(req.params.id).lean(),
            Student.find().sort({ name: 1 }).lean(),
            Course.find().sort({ name: 1 }).lean(),
        ]);

        if (!enrollment) {
            return res.redirect("/ui/enrollments?error=Enrollment not found");
        }

        res.render("enrollments/edit", {
            title: "Edit Enrollment",
            enrollment,
            students,
            courses,
            message: req.query.message,
            error: req.query.error,
        });
    } catch (error) {
        res.redirect(`/ui/enrollments?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/enrollments/:id/update", async (req, res) => {
    try {
        await Enrollment.findByIdAndUpdate(req.params.id, req.body, {
            runValidators: true,
            new: true,
        });
        res.redirect("/ui/enrollments?message=Enrollment updated");
    } catch (error) {
        res.redirect(`/ui/enrollments/${req.params.id}/edit?error=${encodeURIComponent(error.message)}`);
    }
});

router.post("/ui/enrollments/:id/delete", async (req, res) => {
    try {
        await Enrollment.findByIdAndDelete(req.params.id);
        res.redirect("/ui/enrollments?message=Enrollment deleted");
    } catch (error) {
        res.redirect(`/ui/enrollments?error=${encodeURIComponent(error.message)}`);
    }
});

export { router as webRouter };
