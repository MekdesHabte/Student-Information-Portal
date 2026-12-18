
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const students = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        const student = students.find(function (item) {
            return item.email.toLowerCase() === email.toLowerCase();
        });

        if (!student) {
            message.textContent = "Student account not found. Please register first.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Demo login successful! Welcome, " + student.studentName + "!";
        message.style.color = "green";

        loginForm.reset();
    });
}
