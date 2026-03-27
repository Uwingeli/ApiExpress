const express = require("express");
const router = express.Router();

let students = [];

// Create 
router.post("/", (req, res) => {
    const{ id,name, grade} = req.body;

    if(!id || !name || !grade) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    const existingStudent = students.find(student => student.id === id);
    if(existingStudent) {
        return res.status(400).json({ error: "Student with this ID already exists" });
    }
    students.push({ id, name, grade });
    res.status(201).json({ message: "Student created successfully" });

});
//Update

router.put("/:id", (req, res) => {
    const student = students.find(s => s.id === req.params.id);
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
    student.name = req.body.name || student.name;
    student.grade = req.body.grade || student.grade;
    res.json({ message: "Student updated successfully" });

});
//Delete
router.delete("/:id", (req, res) => {
    const index = students.findIndex(s => s.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: "Student not found" });
    }
    students.splice(index, 1);
    res.json({ message: "Student deleted successfully",students });
});
//Lists
router.get("/", (req, res) => {
    res.json(students);
    
});

module.exports = router;



