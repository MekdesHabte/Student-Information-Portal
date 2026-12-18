
document.addEventListener("DOMContentLoaded", function () {
    const students = JSON.parse(
        localStorage.getItem("students") || "[]"
    );

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("registeredStudents").textContent =
        students.length;
});
