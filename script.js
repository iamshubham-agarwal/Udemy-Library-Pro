const searchInput = document.getElementById("search");
const courseContainer = document.getElementById("courses");
const statsContainer = document.getElementById("stats");
const categoryContainer = document.getElementById("cats");

let courses = [];
let filteredCourses = [];
let selectedCategory = "All";

async function loadCourses() {
    try {
        const response = await fetch("data/courses.json");

        if (!response.ok) {
            throw new Error("Unable to load courses.json");
        }

        courses = await response.json();

        filteredCourses = [...courses];

        buildCategories();
        updateStats();
        renderCourses(filteredCourses);

    } catch (err) {
        console.error(err);

        courseContainer.innerHTML = `
            <h2>Failed to load courses.</h2>
            <p>${err.message}</p>
        `;
    }
}

function renderCourses(list) {

    courseContainer.innerHTML = "";

    if (list.length === 0) {
        courseContainer.innerHTML = "<h2>No courses found.</h2>";
        return;
    }

    list.forEach(course => {

        const instructors = Array.isArray(course.instructors)
            ? course.instructors.join(", ")
            : "Unknown";

        const rating = course.rating
            ? Number(course.rating).toFixed(2)
            : "N/A";

        const category = course.category || "Other";

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${course.title}</h3>

            <p><strong>Instructor:</strong><br>${instructors}</p>

            <p><strong>Category:</strong> ${category}</p>

            <p><strong>Rating:</strong> ⭐ ${rating}</p>

            <p><strong>Content:</strong> ${course.content_length || "-"}</p>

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
        courses
            .map(c => c.category)
            .filter(Boolean)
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
            courses
                .map(c => c.category)
                .filter(Boolean)
        )
    ].sort();

    categoryContainer.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.textContent = category;

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {

            selectedCategory = category;

            document
                .querySelectorAll("#cats button")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            applyFilters();

        });

        categoryContainer.appendChild(button);

    });

}

function applyFilters() {

    const keyword = searchInput.value
        .toLowerCase()
        .trim();

    filteredCourses = courses.filter(course => {

        const categoryMatch =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        const title =
            (course.title || "").toLowerCase();

        const instructors =
            Array.isArray(course.instructors)
                ? course.instructors.join(" ").toLowerCase()
                : "";

        const category =
            (course.category || "").toLowerCase();

        const searchMatch =
            title.includes(keyword) ||
            instructors.includes(keyword) ||
            category.includes(keyword);

        return categoryMatch && searchMatch;

    });

    renderCourses(filteredCourses);

}

searchInput.addEventListener("input", applyFilters);

loadCourses();
