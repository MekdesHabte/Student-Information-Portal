
// ======================================
// STUDENT INFORMATION PORTAL
// JavaScript Functionality
// ======================================

// 1. Mobile Navigation Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");

        menuBtn.setAttribute("aria-expanded", isOpen);
        menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
        });
    });
}

// 2. Automatically Update Footer Year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 3. Welcome Button Interaction
const welcomeBtn = document.getElementById("welcomeBtn");

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", function () {
        alert("Welcome to the Student Information Portal! We are happy to support your learning journey.");
    });
}

// 4. Announcement Search and Category Filter

const announcementSearch =
    document.getElementById("announcementSearch");

const categoryFilter =
    document.getElementById("categoryFilter");

const announcementCards =
    document.querySelectorAll(".announcement-card");

const noAnnouncements =
    document.getElementById("noAnnouncements");

function filterAnnouncements() {

    if (!announcementSearch || !categoryFilter) {
        return;
    }

    const searchText = announcementSearch.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    announcementCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noAnnouncements) {
        noAnnouncements.hidden = visibleCount !== 0;
    }
}

if (announcementSearch && categoryFilter) {
    announcementSearch.addEventListener(
        "input", filterAnnouncements
    );

    categoryFilter.addEventListener(
        "change", filterAnnouncements
    );
}
