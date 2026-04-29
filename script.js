// project data - each object holds info for one project card
// i just put everything in one place so its easy to update later

var projects = [

  // project 1
  {
    icon  : "🔢",
    num   : "Project 01",
    title : "Age Calculator",
    desc  : "A beginner-friendly age calculator that computes your exact age in years, months, and days using JavaScript Date functions.",
    tags  : ["HTML", "CSS", "JavaScript"],
    demo  : "https://sudarshanmurade.github.io/age-calculator/",
    github: " https://github.com/sudarshanmurade"
  },

  // project 2
  {
    icon  : "📋",
    num   : "Project 02",
    title : "To-Do List",
    desc  : "A clean task manager where you can add tasks, mark them done and delete them. All tasks save to localStorage so they stay even after the page is refreshed. My first real DOM manipulation project.",
    tags  : ["HTML", "CSS", "JavaScript", "localStorage"],
    demo  : "https://sudarshanmurade.github.io/todo-app/",
    github: "https://github.com/sudarshanmurade/todo-app"
  },

  // project 3
  {
    icon  : "📝",
    num   : "Project 03",
    title : "Notes API",
    desc  : "A REST-style API built with Node.js to create, read, and delete notes. This project focuses on backend logic, routing, and handling data without a frontend.",
    tags  : ["Node.js", "REST API", "Backend"],
    demo  : "#",
    github: "#"
  },

  // project 4
  {
    icon  : "🔗",
    num   : "Project 04",
    title : "URL Shortener",
    desc  : "A backend service built using Node.js that converts long URLs into short links and redirects users to the original URL. Focused on routing and server-side logic.",
    tags  : ["Node.js", "API", "Backend"],
    demo  : "#",
    github: "#"
  }

];


// this function runs when someone clicks "View Project" on a card
// it takes the index number and uses it to pick the right project from the array
// then fills in the modal with that project's data

function openModal(index) {

  var p = projects[index];

  // fill in the modal fields
  document.getElementById("mIcon").textContent  = p.icon;
  document.getElementById("mNum").textContent   = p.num;
  document.getElementById("mTitle").textContent = p.title;
  document.getElementById("mDesc").textContent  = p.desc;

  // build the tags - loop through the array and wrap each one in a span
  var tagsHTML = "";
  for (var i = 0; i < p.tags.length; i++) {
    tagsHTML = tagsHTML + "<span>" + p.tags[i] + "</span>";
  }
  document.getElementById("mTags").innerHTML = tagsHTML;

  // update the button links
  document.querySelector(".modal-btns a:first-child").href = p.demo;
  document.querySelector(".modal-btns a:last-child").href  = p.github;

  // show the modal and disable background scroll
  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";

}


// close the modal and re-enable scrolling
function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}


// close modal if user clicks on the dark background area (not the box itself)
document.getElementById("modalOverlay").addEventListener("click", function(e) {
  if (e.target.id === "modalOverlay") {
    closeModal();
  }
});

// also close if they press Escape
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeModal();
  }
});


// form validation before submitting
// formspree handles the actual email sending, this just checks the fields arent empty

document.getElementById("contactForm").addEventListener("submit", function(e) {

  var name  = document.getElementById("uname").value.trim();
  var email = document.getElementById("uemail").value.trim();

  if (name === "") {
    e.preventDefault();
    alert("Please enter your name.");
    return;
  }

  if (email === "") {
    e.preventDefault();
    alert("Please enter your email address.");
    return;
  }

  // if both are filled, form submits normally to formspree

});


// scroll reveal - elements with class "reveal" are hidden by default
// when they come into view, we add the "visible" class and CSS handles the fade-in

var revealItems = document.querySelectorAll(".reveal");

var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

revealItems.forEach(function(item) {
  observer.observe(item);
});