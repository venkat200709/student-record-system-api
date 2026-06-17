import express from "express";

const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Rahul",
        department: "CSE",
        cgpa: 8.5
    }
];

app.get("/", (req, res) => {
    res.send("Student Management API Running");
});

app.get("/students", (req, res) => {
    res.json(students);
});

app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

app.post("/students", (req, res) => {
    const { id, name, department, cgpa } = req.body;

    const newStudent = {
        id,
        name,
        department,
        cgpa
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        data: newStudent
    });
});

app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

export default app;