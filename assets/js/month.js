function enterWeb() {
  let title = document.querySelector(".title-hero");
  let img = document.querySelector(".img-frame");
  title.classList.add("show-y");
}

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".about",
    start: "0% 95%",
    end: "80% 60%",
    scrub: true,
  },
});
function openLinks(value) {
  window.location.assign(value);
}
function check() {
  if (screen.width >= 992) {
    tl.to(".img-frame ", {
      top: "125%",
      left: "65%",
    });
  } else if (screen.width >= 577) {
    let x = document.querySelector(".hero-content .container .img-hero");
    x.style.position = "absolute";
    x.style.left = "0";
  }
}
window.addEventListener("DOMContentLoaded", () => {
  check();
  enterWeb();
});
window.addEventListener("resize", () => {
  check();
});
