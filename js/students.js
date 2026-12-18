
document.addEventListener("DOMContentLoaded", function () {
    const table = document.getElementById("studentsTable");
    const searchInput = document.getElementById("studentSearch");
    const noStudents = document.getElementById("noStudents");

    const students = JSON.parse(
        localStorage.getItem("students") || "[]"
    );

    function displayStudents(list) {
        table.innerHTML = "";

        if (list.length === 0) {
            noStudents.textContent = "No students found.";
            return;
        }

        noStudents.textContent = "";

        list.forEach(function (student) {
            const row = document.createElement("tr");

            [student.studentName, student.studentId, student.email]
                .forEach(function (value) {
                    const cell = document.createElement("td");
                    cell.textContent = value || "";
                    row.appendChild(cell);
                });

            table.appendChild(row);
        });
    }

    displayStudents(students);

    searchInput.addEventListener("input", function () {
        const search = searchInput.value.toLowerCase();

        const filtered = students.filter(function (student) {
            return (
                (student.studentName || "").toLowerCase().includes(search) ||
                (student.studentId || "").toLowerCase().includes(search)
            );
        });

        displayStudents(filtered);
    });
});
