const searchInput = document.getElementById("search");
const courseContainer = document.getElementById("courses");
const statsContainer = document.getElementById("stats");
const categoryContainer = document.getElementById("cats");

let courses = [];
let filteredCourses = [];

async function loadCourses() {

    const response = await fetch("data/courses.json");
    courses = await response.json();

    filteredCourses = [...courses];

    buildCategories();
    updateStats();
    renderCourses(filteredCourses);

}

function renderCourses(list) {

    courseContainer.innerHTML = "";

    if (list.length === 0) {

        courseContainer.innerHTML =
            "<h2>No courses found.</h2>";

        return;
    }

    list.forEach(course => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${course.title}</h3>

            <p><strong>Instructor:</strong>
            ${Array.isArray(course.instructors)     ? course.instructors.join(", ")     : (course.instructors || "Unknown")}</p>

            <p><strong>Category:</strong>
            ${course.category || "General"}</p>

            <p class="rating">
            ⭐ ${course.rating     ? Number(course.rating).toFixed(2)     : "N/A"}
            </p>

            <a class="btn"
               href="${course.url}"
               target="_blank">
               Open Course
            </a>
        `;

        courseContainer.appendChild(card);

    });

}

function updateStats() {

    const categories = new Set(
        courses.map(c => c.primary_category)
    );

    statsContainer.innerHTML = `

        <div class="card">
            <h3>${courses.length}</h3>
            <p>Total Courses</p>
        </div>

        <div class="card">
            <h3>${categories.size}</h3>
            <p>Categories</p>
        </div>

    `;

}

function buildCategories() {

    const categories = [
        "All",
        ...new Set(
            courses.map(c => c.primary_category)
        )
    ];

    categoryContainer.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.textContent = category;

        button.onclick = () => {

            if (category === "All") {

                filteredCourses = [...courses];

            } else {

                filteredCourses = courses.filter(course =>
                    course.category === category
                );

            }

            renderCourses(filteredCourses);

        };

        categoryContainer.appendChild(button);

    });

}

searchInput.addEventListener("input", function () {

    const keyword = this.value.toLowerCase();

    const results = filteredCourses.filter(course =>

        course.title.toLowerCase().includes(keyword)

    );

    renderCourses(results);

});

loadCourses();
