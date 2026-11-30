
/* ==============================
   HOMEPAGE JAVASCRIPT
================================= */

console.log("Personal Portfolio Website Loaded Successfully!");


const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const formMessage = document.getElementById("formMessage");

        formMessage.textContent = "Thank you, " + name + "! Your feedback has been submitted.";

        feedbackForm.reset();
    });
}


/* Scroll Reveal */

const revealElements = document.querySelectorAll(
    ".section-heading, .bio-section, .project-card, .video-card, .feedback-container"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        observer.observe(element);
    });
} else {
    revealElements.forEach(function(element) {
        element.classList.add("show");
    });
}


/* ============================= */
/* INTERACTIVE WEBSITE MASCOT    */
/* ============================= */

const characterBox = document.getElementById("character-box");
const bubble = document.getElementById("speech-bubble");

if (characterBox && bubble) {

    const lines = [
        "Hi there!",
        "Need help?",
        "Stop poking me!",
        "Nice website!",
        "Welcome to my portfolio!",
        "Explore my projects!",
        "Thanks for visiting!"
    ];

    let index = 0;
    let timeout;

    function showMessage() {

        bubble.textContent = lines[index];

        bubble.classList.add("show");

        index = (index + 1) % lines.length;

        clearTimeout(timeout);

        timeout = setTimeout(function() {
            bubble.classList.remove("show");
        }, 2500);
    }

    characterBox.addEventListener("click", showMessage);

    characterBox.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            showMessage();

        }

    });

}

/* ============================= */
/* PORTFOLIO IMAGE GALLERY       */
/* ============================= */

const projectImages = {
    nabau: {
        title: "Interactive AR",
        images: [
            "Image/AR1.png",
            "Image/AR2.png",
            "Image/AR3.png"
        ]
    },

    environment: {
        title: "3D Environment Design",
        images: [
            "Image/A1.png",
            "Image/A2.png",
            "Image/A3.png",
            "Image/A4.png",
            "Image/A5.png"
        ]
    },

    programming: {
        title: "Computer Graphics Project",
        images: [
            "Image/B1.png",
        ]
    },

    creative: {
        title: "Video Production Work",
        images: [
      "Image/C1.png",
      "Image/C2.png"
        ]
    }
};

const galleryModal = document.getElementById("gallery-modal");
const galleryImage = document.getElementById("gallery-image");
const galleryTitle = document.getElementById("gallery-title");
const galleryCounter = document.getElementById("gallery-counter");

const closeGallery = document.getElementById("gallery-close");
const nextImage = document.getElementById("gallery-next");
const prevImage = document.getElementById("gallery-prev");

let currentProject = null;
let currentImageIndex = 0;

if (galleryModal && galleryImage && galleryTitle &&
    galleryCounter && closeGallery && nextImage && prevImage) {

// Display the selected image
function showGalleryImage() {
    const images = projectImages[currentProject].images;

    galleryImage.src = images[currentImageIndex];

    galleryCounter.textContent =
        `Image ${currentImageIndex + 1} of ${images.length}`;
}

// Open a project gallery
function openGallery(project) {
    currentProject = project;
    currentImageIndex = 0;

    galleryTitle.textContent = projectImages[project].title;

    showGalleryImage();

    galleryModal.classList.add("active");
    galleryModal.setAttribute("aria-hidden", "false");
}

// Close the gallery
function closeGalleryPopup() {
    galleryModal.classList.remove("active");
    galleryModal.setAttribute("aria-hidden", "true");
}

// Click on a project card
document.querySelectorAll(".project-card[data-gallery]").forEach(card => {

    card.addEventListener("click", function() {
        openGallery(card.dataset.gallery);
    });

    // Keyboard accessibility
    card.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openGallery(card.dataset.gallery);
        }

    });

});

// Next image
nextImage.addEventListener("click", function(event) {
    event.stopPropagation();

    const images = projectImages[currentProject].images;

    currentImageIndex = (currentImageIndex + 1) % images.length;

    showGalleryImage();
});

// Previous image
prevImage.addEventListener("click", function(event) {
    event.stopPropagation();

    const images = projectImages[currentProject].images;

    currentImageIndex =
        (currentImageIndex - 1 + images.length) % images.length;

    showGalleryImage();
});

// Close button
closeGallery.addEventListener("click", closeGalleryPopup);

// Click outside the gallery content
galleryModal.addEventListener("click", function(event) {

    if (event.target === galleryModal) {
        closeGalleryPopup();
    }

});

// Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && galleryModal.classList.contains("active")) {
        closeGalleryPopup();
    }

});
    }

/* ============================= */
/* VIDEO GALLERY                */
/* ============================= */

const videoFiles = [
    "Video/Video_1.mp4",
    "Video/Video_2.mp4",
    "Video/Video_3.mp4"
];

const videoTitles = [
    "Video Project 1",
    "Video Project 2",
    "Video Project 3"
];

const videoModal = document.getElementById("video-modal");
const videoPlayer = document.getElementById("video-player");
const videoClose = document.getElementById("video-close");
const videoTitle = document.getElementById("video-title");

if (videoModal && videoPlayer && videoClose && videoTitle) {

    document.querySelectorAll(".video-project").forEach(function(card) {

        function openVideo() {
            const index = Number(card.dataset.video);

            videoTitle.textContent = videoTitles[index];

            videoPlayer.pause();
            videoPlayer.src = videoFiles[index];
            videoModal.classList.add("active");

            videoPlayer.load();
        }

        card.addEventListener("click", openVideo);

        card.addEventListener("keydown", function(event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openVideo();
            }
        });

    });

    function closeVideo() {
        videoPlayer.pause();
        videoPlayer.removeAttribute("src");
        videoPlayer.load();

        videoModal.classList.remove("active");
    }

    videoClose.addEventListener("click", closeVideo);

    videoModal.addEventListener("click", function(event) {
        if (event.target === videoModal) {
            closeVideo();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (videoModal.classList.contains("active") &&
            event.key === "Escape") {
            closeVideo();
        }
    });

}