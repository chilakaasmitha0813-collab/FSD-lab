
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

// Get the correct directory of this JavaScript file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute path to the JSON file
const dataFile = path.join(__dirname, "data", "faculty.json");

// Create data folder and file if they do not exist
if (!fs.existsSync(path.dirname(dataFile))) {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
}

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]", "utf-8");
}

// Read faculty data
const readData = () => {
    return JSON.parse(fs.readFileSync(dataFile, "utf-8"));
};

// Write faculty data
const writeData = (data) => {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf-8");
};

// POST - Create faculty
app.post("/api/v1/faculty", (req, res) => {
    try {
        const allFaculty = readData();

        const newFaculty = {
            id: allFaculty.length
                ? Math.max(...allFaculty.map(f => f.id)) + 1
                : 1,
            ...req.body
        };

        allFaculty.push(newFaculty);
        writeData(allFaculty);

        res.status(201).json({
            message: "Faculty created successfully",
            data: newFaculty
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Read all faculty, optionally filter by department
app.get("/api/v1/faculty", (req, res) => {
    try {
        let faculty = readData();
        const dept = req.query.dept;

        if (dept) {
            faculty = faculty.filter(f => f.dept === dept);
        }

        res.status(200).json({
            message: "Faculty fetched successfully",
            data: faculty
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Read faculty by ID
app.get("/api/v1/faculty/:id", (req, res) => {
    try {
        const id = Number(req.params.id);
        const faculty = readData().find(f => f.id === id);

        if (!faculty) {
            return res.status(404).json({ message: "Faculty not found" });
        }

        res.json({
            message: "Faculty details fetched successfully",
            data: faculty
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT - Update faculty
app.put("/api/v1/faculty/:id", (req, res) => {
    try {
        const id = Number(req.params.id);
        const allFaculty = readData();
        const index = allFaculty.findIndex(f => f.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Faculty not found" });
        }

        // Prevent changing the ID through the request body
        const { id: ignoredId, ...changes } = req.body;

        allFaculty[index] = { ...allFaculty[index], ...changes };
        writeData(allFaculty);

        res.json({
            message: "Faculty updated successfully",
            data: allFaculty[index]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete faculty
app.delete("/api/v1/faculty/:id", (req, res) => {
    try {
        const id = Number(req.params.id);
        const allFaculty = readData();
        const index = allFaculty.findIndex(f => f.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Faculty not found" });
        }

        const deletedFaculty = allFaculty.splice(index, 1)[0];
        writeData(allFaculty);

        res.json({
            message: "Faculty deleted successfully",
            data: deletedFaculty
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server
app.listen(4000, () => {
    console.log("Server is running at http://localhost:4000");
});


