
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentName = document.getElementById("studentName").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        let students = JSON.parse(localStorage.getItem("students") || "[]");

        const alreadyRegistered = students.some(
            student => student.studentId === studentId
        );

        if (alreadyRegistered) {
            message.textContent = "This Student ID is already registered!";
            message.style.color = "red";
            return;
        }

        // Save student information, not passwords
        const newStudent = {
            studentName: studentName,
            studentId: studentId,
            email: email
        };

        students.push(newStudent);
        localStorage.setItem("students", JSON.stringify(students));

        message.textContent = "Registration successful!";
        message.style.color = "green";

        registerForm.reset();
    });
}
