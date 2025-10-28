let month = "أكتوبر";
function navbar() {
  let content = `
            <div class="container">
            <a class="navbar-brand glow-text" href="https://www.facebook.com/share/g/1GtDEE9N9w/">

                <div class="logo-container">
                    <i class="fas fa-graduation-cap"></i>
                    <span>الشهيد علاء عزت</span>
                </div>
                
            </a>
            
            <button class="navbar-toggler glass-btn" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <i class="fas fa-bars"></i>
            </button>
            
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link active" href="#hero"><i class="fas fa-home"></i> الرئيسية</a></li>
                    <li class="nav-item"><a class="nav-link" href="#about"><i class="fas fa-info-circle"></i> عن المدرسة</a></li>
                    <li class="nav-item"><a class="nav-link" href="#excellent"><i class="fas fa-crown"></i> المتفوقين</a></li>
                    <li class="nav-item"><a class="nav-link" href="#activities"><i class="fas fa-football-ball"></i> الأنشطة</a></li>
                    <li class="nav-item"><a class="nav-link" href="#rules"><i class="fas fa-gavel"></i> القوانين</a></li>
                    <li class="nav-item"><div class= "dropdown">
                    <button class="dropdown-toggle btn drop" data-bs-toggle = "dropdown"> المزيد &nbsp</button>
                    <ul class="dropdown-menu">
                       <!-- <a class="dropdown-item" href="heighStudent.html">الطلاب المتفوقين</a> -->
                        <a class="dropdown-item" href="oct.html">شهر ${month}</a>
                    </ul>

                    </div></li>
                </ul>
            </div>
        </div>
    `;
  document.getElementById("navbar-box").innerHTML = content;
}

// back
// Initialize Particle.js

function checkTypeWeb(particleValue = 100) {
  let webs = ["home", "oct"];
  let body = document.body.dataset.name;

  if (body === "oct") {
    particleValue = 200;
  }
  return particleValue;
}

particlesJS("particles-js", {
  particles: {
    number: {
      value: checkTypeWeb(),
      density: { enable: true, value_area: 800 },
    },
    color: { value: "#3b82f6" },
    shape: { type: "circle" },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#f59e0b",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
    },
  },
});

// go up part
let arrow = document.querySelector(".go-up");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    arrow.classList.add("show");
  } else {
    arrow.classList.remove("show");
  }
});
arrow.onclick = (_) => window.scrollTo({ top: 0, behavior: "smooth" });

window.addEventListener("DOMContentLoaded", () => {
  navbar();
  checkTypeWeb();
  footer();
  year();

  let load = document.getElementById("load");
  let project = document.querySelector(".project");

  setTimeout(() => {
    load.innerHTML = "";
    load.style.display = "none";
  }, 1000);
  // because any body can add display block
  // and design will not be blanced
  project.style.display = "block";
});

function footer() {
  let footer = document.querySelector("footer");
  let btns = false;
  let values = false;
  let numberOfSchool = " 0106 483 0064";
  if (document.body.dataset.name === "oct") {
    btns = ["الرئيسية", "من انا", "تكريم", "المزيد"];
    values = ["hero", "about", "manger", "more"];
  } else if (document.body.dataset.name === "home") {
    btns = ["الرئيسية", "الطلاب المتفوقين", "الأنشطة", "القوانين"];
    values = ["hero", "excellent", "activities", "rules"];
  }
  let footerHTML = `
          <div class="container">
        <div class="row">

          <div class="col-md-4">
            <div class="footer-brand">
              <i class="fas fa-graduation-cap"></i>
              <h4>مدرسة الشهيد علاء عزت</h4>
              <p>نحو مستقبل مشرق بجيل واعي ومتعلم</p>
            </div>
          </div>



          <div class="col-md-4">
            <h5>روابط سريعة</h5>
            <ul class="footer-links">
              <li><a href="#${values[0]}">${btns[0]}</a></li>
              <li><a href="#${values[1]}">${btns[1]}</a></li>
              <li><a href="#${values[2]}">${btns[2]}</a></li>
              <li><a href="#${values[3]}">${btns[3]}</a></li>
            </ul>
          </div>


          
          <div class="col-md-4  contact">
            <h5>التواصل</h5>
            <div class="contact-info">
              <p>
                <i class="fas fa-map-marker-alt"></i> مدينة الخصوص، القليوبية
              </p>
              <p><i class="fas fa-phone"></i> ${numberOfSchool}</p>
              <p><i class="fa-brands fa-facebook"></i> مدرسة الشهيد علاء عزت ثانوي بنين</p>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            &copy; <span id="theYear"> </span> مدرسة الشهيد علاء عزت الثانوية.
            جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    `;

  footer.innerHTML = footerHTML;
}

// print the year
function year() {
  let getYear = new Date().getFullYear();
  let span = document.getElementById("theYear");
  span.innerHTML = getYear;
}
