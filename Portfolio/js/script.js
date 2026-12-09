
const modules = {
    1: [
        ["Programming", "Pending"],
        ["Computer Systems", "Pending"],
        ["Mathematics", "Pending"]
    ],
    2: [
        ["Object Oriented Programming", "Pending"],
        ["Databases", "Pending"],
        ["Computer Networks", "Pending"]
    ],
    3: [
        ["Software Engineering", "Pending"],
        ["Web Development", "Pending"],
        ["Work Placement", "Pending"]
    ],
    4: [
        ["Data Visualisation", "Pending"],
        ["Software Architecture", "Pending"],
        ["Algorithms", "Pending"],
        ["Final Year Project", "Pending"]
    ]
};

const yearSelect = document.getElementById("yearSelect");
const moduleTable = document.getElementById("moduleTable");

function displayModules() {
    const year = yearSelect.value;

    moduleTable.innerHTML = "";

    for (let module of modules[year]) {
        moduleTable.innerHTML += `
            <tr>
                <td>${module[0]}</td>
                <td>${module[1]}</td>
            </tr>
        `;
    }
}

yearSelect.addEventListener("change", displayModules);

displayModules();

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");

for (let button of filterButtons) {
    button.addEventListener("click", function () {
        const year = button.dataset.year;

        for (let project of projects) {
            if (year === "all" || project.dataset.year === year) {
                project.style.display = "";
            } else {
                project.style.display = "none";
            }
        }

        for (let btn of filterButtons) {
            btn.classList.remove("btn-primary");
            btn.classList.add("btn-outline-primary");
        }

        button.classList.remove("btn-outline-primary");
        button.classList.add("btn-primary");
    });
}

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    const subject = "Portfolio Enquiry";
    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;

    window.location.href = "mailto:x00208768@mytudublin.ie?subject="
        + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
});
