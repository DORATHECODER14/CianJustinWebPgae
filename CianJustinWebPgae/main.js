let lastScrollTop = 0;
const navbar = document.getElementById("navbar");
let scrollTimeout;

window.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);

  const currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > lastScrollTop) {
    // Scrolling down
    navbar.style.top = "-60px";
  } else {
    // Scrolling up
    navbar.style.top = "0";
  }
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // For Mobile or negative scrolling

  // Set timeout to remove the navbar when scrolling stops
  scrollTimeout = setTimeout(() => {
    navbar.style.top = "-60px";
  }, 2000); // Adjust the delay as needed
});
