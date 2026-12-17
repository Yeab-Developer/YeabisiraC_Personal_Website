// Display a welcome message in the browser console
console.log("Welcome to yeabisira's personal website!");

// Display a message when the page loads
alert("Welcome to my personal website!");

// Get the menu button and navigation links
const menuToggle = 
document.getElementById("menuToggle");

const navLinks = 
document.getElementById("navLinks");

// Open and close mobile navigation
menuToggle.addEventListner("click", function () {

    navLinks.classList.toggle("open");
});

// Close the menu after clicking a navigation link
const links =
navLinks.querySelectorAll("a");

links.forEach(function(link) {
     
    link.addEventListner("click", function() {

        navLinks.classList.remove("open");
    });
});

// Simple contact form validation
const contactForm =
document.getElementById("contactForm");

const formFeedback =
document.getElementById("formFeedback");

contactForm.addEventListner("submit", function(event) {
     event.preventDefault();

    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const message =
    document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formFeedback.textContent = "Please fill in all fields";
        formFeedback.style.color = "red";
    }
    else{
        formFeedback.textContent = "Thank you, " + name +"! Your form is valid,";
        formFeedback.style.color = "green";
    }
         
           contactForm.reset();
});