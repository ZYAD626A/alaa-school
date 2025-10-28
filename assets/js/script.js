// Excellent Students Data
// an array have all the first studnts in school
const excellentStudents = [
  {
    id: 1,
    name: "يوسف عبدالكريم فتحي  ",
    grade: "الصف ألاول الثانوي",
    average: 359.1,
    achievements: ["الأول على المدرسة", "طالب متميز"],
    avatar: "👨‍🎓",
  },
  {
    id: 2,
    name: "حسام مصطفي أحمد",
    grade: "الصف ألاول الثانوي",
    average: 355.9,
    achievements: ["الثاني علي المدرسه", "طالب متميز"],
    avatar: "💡",
  },
  {
    id: 3,
    name: " باسم رضا محمد صلاح",
    grade: "الصف الأول الثانوي",
    average: 353.7,
    achievements: ["الثالث علي المدرسه", "طالب متميز"],
    avatar: "⭐",
  },
  {
    id: 4,
    name: "زياد محمود عبدالعال ",
    grade: "الصف ألاول الثانوي",
    average: 350.9,
    achievements: ["الرابع علي المدرسه", "طالب متميز"],
    avatar: "🚀",
  },
];

// Load Excellent Students
// print the data in dives or cards
function loadExcellentStudents() {
  const container = document.getElementById("excellentStudentsContainer");

  excellentStudents.forEach((student, index) => {
    const studentCard = `
            <div class="col-md-6 col-lg-3 card-animation">

                <div class="student-card neumorphism" onclick="showStudentDetails(${
                  student.id
                })">
                    
                    <div class="position-relative">
                        <div class="student-avatar">
                            ${student.avatar}
                        </div>
                        <div class="student-rank">
                            ${index + 1}
                        </div>
                    </div>

                    <h4 class="mt-3">${student.name}</h4>
                    <p class="text-muted">${student.grade}</p>
                    <div class="average-badge">
                        <span class="badge bg-success fs-6">المجموع ${
                          student.average
                        }</span>
                    </div>
                    <div class="achievements mt-2">
                        ${student.achievements
                          .map(
                            (ach) =>
                              `<span class="badge bg-primary me-1 mb-1">${ach}</span>`
                          )
                          .join("")}
                    </div>
                </div>

            </div>
        `;
    container.innerHTML += studentCard;
  });
}

// Show Student Details
// alert message have a some information about the student
function showStudentDetails(studentId) {
  const student = excellentStudents.find((s) => s.id === studentId);

  Swal.fire({
    title: student.name,
    html: `
            <div class="text-start ">
                <p><strong>الصف:</strong> ${student.grade}</p>
                <p><strong>المعدل:</strong> ${student.average}%</p>
                <p><strong>الإنجازات:</strong></p>
                <ul>
                    ${student.achievements
                      .map((ach) => `<li>${ach}</li>`)
                      .join("")}
                </ul>
            </div>
        `,
    icon: "success",
    confirmButtonText: "ممتاز!",
    background: "var(--glass-bg)",
    color: "var(--text-light)",
    backdrop: "rgba(0,0,0,0.8)",
  });
}

// Counter Animation
function startCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    const duration = 1000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}

// Accordion Functionality
function initAccordion() {
  // i wanna all items to add click in them
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    // get me the my item in header not body
    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {
      // Close all items
      accordionItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current item
      item.classList.toggle("active");
    });
  });
}

// Activity Cards Interaction
function initActivityCards() {
  const activityCards = document.querySelectorAll(".activity-card");

  activityCards.forEach((card) => {
    card.addEventListener("click", function () {
      const activityType = this.getAttribute("data-activity");

      const activities = {
        sports: "الأنشطة الرياضية تشمل كرة القدم، السلة، الطائرة، وألعاب القوى",
        cultural: "الأنشطة الثقافية تشمل المسرح، الشعر، الأدب، والمناظرات",
        scientific: "الأنشطة العلمية تشمل المشاريع البحثية والمعارض العلمية",
        art: "الأنشطة الفنية تشمل الرسم، التشكيل، والخط العربي",
      };

      Swal.fire({
        title: this.querySelector("h4").textContent,
        text: activities[activityType],
        icon: "info",
        confirmButtonText: "رائع!",
        background: "var(--glass-bg)",
        color: "var(--text-light)",
      });
    });
  });
}

// Scroll to Section
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth",
  });
}
// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar-glass");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(15, 23, 42, 0.95)";
      navbar.style.backdropFilter = "blur(20px)";
    } else {
      navbar.style.background = "var(--glass-bg)";
      navbar.style.backdropFilter = "blur(20px)";
    }
  });
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  loadExcellentStudents();
  initAccordion();
  initActivityCards();
  initNavbarScroll();

  // Start counters when stats section is in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startCounters();
        observer.unobserve(entry.target);
      }
    });
  });

  observer.observe(document.querySelector(".stats-section"));
});

// Add some interactive effects
document.addEventListener("mousemove", function (e) {
  const cards = document.querySelectorAll(".student-card, .activity-card");

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = (x - centerX) / 25;
      const rotateX = (centerY - y) / 25;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    } else {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    }
  });
});
