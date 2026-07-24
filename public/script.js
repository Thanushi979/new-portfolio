console.log("Portfolio website loaded successfully!");


// ==========================================
// Get HTML Elements
// ==========================================

const projectTitle = document.getElementById("projectTitle");
const projectDescription = document.getElementById("projectDescription");
const projectTechnologies = document.getElementById("projectTechnologies");
const projectLink = document.getElementById("projectLink");

const saveProjectButton = document.getElementById("saveProject");

const projectContainer = document.getElementById("projectContainer");

const adminProjectList = document.getElementById("adminProjectList");


// This variable stores the ID of the project
// currently being edited.

let editingProjectId = null;


// ==========================================
// Load Projects From MongoDB
// ==========================================

async function loadProjects() {

    try {

        const response = await fetch("/api/projects");

        const projects = await response.json();


        // Display projects on Projects section

        displayProjects(projects);


        // Display projects on Admin section

        displayAdminProjects(projects);


    } catch (error) {

        console.log("Error loading projects:", error);

    }

}


// ==========================================
// Display Projects On Main Projects Section
// ==========================================

function displayProjects(projects) {

    projectContainer.innerHTML = "";


    if (projects.length === 0) {

        projectContainer.innerHTML = `
            <p>No projects available.</p>
        `;

        return;

    }


    projects.forEach(project => {

        const projectCard = document.createElement("div");

        projectCard.className = "project-card";


        projectCard.innerHTML = `

            <h3>${project.title}</h3>

            <p>
                ${project.description}
            </p>

            <div class="skills">

                ${project.technologies
                    .map(technology => `<span>${technology}</span>`)
                    .join("")}

            </div>

            <a
                href="${project.link}"
                target="_blank"
                class="project-link"
            >
                View Project
            </a>

        `;


        projectContainer.appendChild(projectCard);

    });

}


// ==========================================
// Display Projects On Admin Section
// ==========================================

function displayAdminProjects(projects) {

    adminProjectList.innerHTML = "";


    if (projects.length === 0) {

        adminProjectList.innerHTML = `
            <p>No projects available.</p>
        `;

        return;

    }


    projects.forEach(project => {

        const adminCard = document.createElement("div");

        adminCard.className = "admin-project-card";


        adminCard.innerHTML = `

            <h4>${project.title}</h4>

            <p>
                ${project.description}
            </p>

            <p>
                Technologies:
                ${project.technologies.join(", ")}
            </p>

            <p>
                Link:
                <a
                    href="${project.link}"
                    target="_blank"
                >
                    View Project
                </a>
            </p>


            <button
                onclick="editProject('${project._id}')"
            >
                Edit
            </button>


            <button
                onclick="deleteProject('${project._id}')"
            >
                Delete
            </button>

        `;


        adminProjectList.appendChild(adminCard);

    });

}


// ==========================================
// Add / Update Project
// ==========================================

saveProjectButton.addEventListener("click", async () => {


    // Get values from form

    const title = projectTitle.value.trim();

    const description = projectDescription.value.trim();

    const technologies = projectTechnologies.value
        .split(",")
        .map(tech => tech.trim())
        .filter(tech => tech !== "");

    const link = projectLink.value.trim();


    // Check required fields

    if (!title || !description || technologies.length === 0) {

        alert("Please fill all required fields.");

        return;

    }


    // Create project object

    const projectData = {

        title: title,

        description: description,

        technologies: technologies,

        link: link

    };


    try {


        // ==========================================
        // UPDATE EXISTING PROJECT
        // ==========================================

        if (editingProjectId) {


            const response = await fetch(
                `/api/projects/${editingProjectId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(projectData)
                }
            );


            const data = await response.json();


            if (response.ok) {

                alert("Project updated successfully!");

                editingProjectId = null;

                saveProjectButton.textContent = "Save Project";

                clearForm();

                loadProjects();

            } else {

                alert("Error updating project.");

                console.log(data);

            }


        }

        // ==========================================
        // ADD NEW PROJECT
        // ==========================================

        else {


            const response = await fetch(
                "/api/projects",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(projectData)
                }
            );


            const data = await response.json();


            if (response.ok) {

                alert("Project added successfully!");

                clearForm();

                loadProjects();

            } else {

                alert("Error adding project.");

                console.log(data);

            }

        }


    } catch (error) {

        console.log("Server error:", error);

        alert("Server error!");

    }

});


// ==========================================
// Edit Project
// ==========================================

async function editProject(id) {

    try {


        const response = await fetch("/api/projects");

        const projects = await response.json();


        const project = projects.find(
            item => item._id === id
        );


        if (!project) {

            alert("Project not found.");

            return;

        }


        // Put project data into form

        projectTitle.value = project.title;

        projectDescription.value = project.description;

        projectTechnologies.value =
            project.technologies.join(", ");

        projectLink.value = project.link;


        // Store project ID

        editingProjectId = project._id;


        // Change button text

        saveProjectButton.textContent =
            "Update Project";


        // Scroll to Admin form

        document
            .getElementById("admin")
            .scrollIntoView({
                behavior: "smooth"
            });


    } catch (error) {

        console.log("Error editing project:", error);

    }

}


// ==========================================
// Delete Project
// ==========================================

async function deleteProject(id) {


    const confirmDelete =
        confirm("Are you sure you want to delete this project?");


    if (!confirmDelete) {

        return;

    }


    try {


        const response = await fetch(
            `/api/projects/${id}`,
            {
                method: "DELETE"
            }
        );


        const data = await response.json();


        if (response.ok) {

            alert("Project deleted successfully!");

            loadProjects();

        } else {

            alert("Error deleting project.");

            console.log(data);

        }


    } catch (error) {

        console.log("Error deleting project:", error);

    }

}


// ==========================================
// Clear Form
// ==========================================

function clearForm() {

    projectTitle.value = "";

    projectDescription.value = "";

    projectTechnologies.value = "";

    projectLink.value = "";

    editingProjectId = null;

    saveProjectButton.textContent =
        "Save Project";

}


// ==========================================
// Load Projects When Page Opens
// ==========================================

loadProjects();