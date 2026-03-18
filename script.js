// Simple JavaScript for SpeedZone Cars Website

// greeting based on time of day
function showGreeting() {
    var currentHour = new Date().getHours();
    var greetText = "";

    if (currentHour < 12) {
        greetText = "Good Morning! Welcome to SpeedZone Cars 🌅";
    } else if (currentHour < 17) {
        greetText = "Good Afternoon! Welcome to SpeedZone Cars ☀️";
    } else {
        greetText = "Good Evening! Welcome to SpeedZone Cars 🌙";
    }

    // show greeting at top of page
    var greetDiv = document.createElement("div");
    greetDiv.className = "greetingMsg";
    greetDiv.textContent = greetText;
    greetDiv.style.display = "block";
    document.body.insertBefore(greetDiv, document.body.firstChild);
}

// run greeting when page loads
showGreeting();

// form validation
var contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var name = document.getElementById("fullname").value;
        var email = document.getElementById("email").value;

        if (name === "" || email === "") {
            alert("Please fill in all required fields!");
            return;
        }

        alert("Thank you " + name + "! Your enquiry has been submitted. We will contact you at " + email + " soon.");

        // clear the form
        contactForm.reset();
    });
}

// change video when clicking preview
function changeVideo(videoSrc, title, element) {
    var mainVideo = document.getElementById("mainVideo");
    var videoTitle = document.getElementById("videoTitle");

    if (mainVideo) {
        mainVideo.src = videoSrc;
        mainVideo.load();
        mainVideo.play();
    }

    if (videoTitle) {
        videoTitle.textContent = title;
    }

    // update active preview
    var allPreviews = document.querySelectorAll(".preview-item");
    for (var i = 0; i < allPreviews.length; i++) {
        allPreviews[i].classList.remove("active-preview");
    }
    element.classList.add("active-preview");
}
