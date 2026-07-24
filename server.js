const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Project = require("./models/project");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Serve Frontend
app.use(express.static("public"));


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:");
        console.log(error);
    });


// Test Route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Portfolio API is working!"
    });
});

// Get All Projects
app.get("/api/projects", async (req, res) => {

    try {

        const projects = await Project.find();

        res.json(projects);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching projects",
            error: error.message
        });

    }

});

// Add New Project
app.post("/api/projects", async (req, res) => {

    try {

        const newProject = new Project({
            title: req.body.title,
            description: req.body.description,
            technologies: req.body.technologies,
            link: req.body.link
        });

        const savedProject = await newProject.save();

        res.status(201).json(savedProject);

    } catch (error) {

        res.status(500).json({
            message: "Error adding project",
            error: error.message
        });

    }

});
// Update Project
app.put("/api/projects/:id", async (req, res) => {

    try {

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                description: req.body.description,
                technologies: req.body.technologies,
                link: req.body.link
            },
            {
                new: true
            }
        );

        res.json(updatedProject);

    } catch (error) {

        res.status(500).json({
            message: "Error updating project",
            error: error.message
        });

    }

});
// Delete Project
app.delete("/api/projects/:id", async (req, res) => {

    try {

        await Project.findByIdAndDelete(req.params.id);

        res.json({
            message: "Project deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting project",
            error: error.message
        });

    }

});
// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});