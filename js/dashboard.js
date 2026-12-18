
document.addEventListener("DOMContentLoaded", function () {
    const students = JSON.parse(
        localStorage.getItem("students") || "[]"
    );

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("registeredStudents").textContent =
        students.length;

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("loggedIn");
            localStorage.removeItem("currentUser");

            window.location.href = "login.html";
        });
    }
});
