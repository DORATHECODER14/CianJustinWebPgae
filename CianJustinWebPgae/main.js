let hideTimeout;

function hideNavbar() {
  document.getElementById("navbar").classList.add("hidden");
}

function showNavbar() {
  document.getElementById("navbar").classList.remove("hidden");
  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(hideNavbar, 3000);
}

window.addEventListener("scroll", showNavbar);

// Initial hide after page loads
hideTimeout = setTimeout(hideNavbar, 3000);
