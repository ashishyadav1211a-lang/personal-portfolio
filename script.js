const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


// =========================
// Scroll Reveal Animation
// =========================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => {
    item.classList.add("is-visible");
  });
}


// =========================
// Sidebar Navigation
// =========================

const navLinks = document.querySelectorAll(".side-nav .nav-item");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {

    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// =========================
// Project Screenshot Galleries
// =========================

const projectDialog = document.getElementById("project-gallery-dialog");
const projectDialogTitle = document.getElementById("project-dialog-title");
const projectDialogCategory = document.getElementById("project-dialog-category");
const projectDialogDescription = document.getElementById("project-dialog-description");
const projectDialogFeatures = document.getElementById("project-dialog-features");
const projectDialogTechnologies = document.getElementById("project-dialog-technologies");
const projectGalleryImage = document.getElementById("project-gallery-image");
const projectGalleryCaption = document.getElementById("project-gallery-caption");
const projectGalleryCount = document.getElementById("project-gallery-count");
const projectGalleryThumbnails = document.getElementById("project-gallery-thumbnails");

if (
  projectDialog instanceof HTMLDialogElement &&
  projectDialogTitle &&
  projectDialogCategory &&
  projectDialogDescription &&
  projectDialogFeatures &&
  projectDialogTechnologies &&
  projectGalleryImage instanceof HTMLImageElement &&
  projectGalleryCaption &&
  projectGalleryCount &&
  projectGalleryThumbnails
) {
  const projects = {
    "image-to-pdf": {
      title: "Image to PDF & PDF Utility",
      category: "Android App",
      description:
        "An Android utility for everyday image and PDF tasks. Select images from your gallery or camera, convert them into PDFs, compress image or PDF files, and combine multiple PDFs.",
      technologies: "Kotlin, Jetpack Compose, Firebase",
      features: [
        "Convert selected images into a PDF.",
        "Compress images and PDFs with file-size controls.",
        "Merge multiple PDFs and reorder files before combining.",
        "Rename files and adjust PDF page size, orientation, and margins.",
      ],
      screenshots: [
        {
          src: "Image/projects/image-to-pdf/home-add-images.jpg",
          alt: "Add Images screen with Gallery and Camera options",
          caption: "Choose images from the gallery or camera",
        },
        {
          src: "Image/projects/image-to-pdf/home-dashboard.jpg",
          alt: "PDF Tools home screen listing image and PDF utilities",
          caption: "The PDF Tools home screen",
        },
        {
          src: "Image/projects/image-to-pdf/reduce-image-selected.jpg",
          alt: "Reduce Image Size screen with a selected image and compression settings",
          caption: "Choose a target size and rename an image",
        },
        {
          src: "Image/projects/image-to-pdf/image-to-pdf-convert.jpg",
          alt: "Image to PDF screen with PDF naming and conversion options",
          caption: "Prepare and convert images to PDF",
        },
        {
          src: "Image/projects/image-to-pdf/merge-pdf-files.jpg",
          alt: "Merge PDF screen with selected files that can be reordered",
          caption: "Select and reorder PDFs before merging",
        },
        {
          src: "Image/projects/image-to-pdf/merge-options.jpg",
          alt: "Merge Options screen with page size, orientation, and margin settings",
          caption: "Choose page size, orientation, and margins",
        },
        {
          src: "Image/projects/image-to-pdf/reduce-image-options.jpg",
          alt: "Image compression screen showing estimated size and reduction",
          caption: "Preview the estimated image size and compression",
        },
        {
          src: "Image/projects/image-to-pdf/reduce-pdf-options.jpg",
          alt: "Reduce PDF Size screen with target size controls",
          caption: "Set a target size for PDF compression",
        },
      ],
    },
    "attendance-tracker": {
      title: "Attendance Student Tracking System",
      category: "Student System",
      description:
        "A teacher-focused Android app for managing attendance across programs and branches. Teachers can record attendance, review student records and percentages, filter attendance reports, and export data.",
      technologies: "Java, XML, Firebase Auth, Cloud Firestore",
      features: [
        "Teacher login and selection of academic programs and branches.",
        "Mark students present or absent and manage missed attendance.",
        "View student lists and individual attendance percentages.",
        "Filter students by attendance level and export reports as CSV.",
      ],
      screenshots: [
        {
          src: "Image/projects/attendance-tracker/teacher-login.jpg",
          alt: "Teacher login screen with email and password fields",
          caption: "Teacher sign-in",
        },
        {
          src: "Image/projects/attendance-tracker/attendance-programs.jpg",
          alt: "Attendance System screen listing academic programs",
          caption: "Choose an academic program",
        },
        {
          src: "Image/projects/attendance-tracker/attendance-actions.jpg",
          alt: "Select Action screen for taking attendance, viewing students, and reports",
          caption: "Choose an attendance task",
        },
        {
          src: "Image/projects/attendance-tracker/branch-selection.jpg",
          alt: "Choose Branch screen listing available branches",
          caption: "Select a branch",
        },
        {
          src: "Image/projects/attendance-tracker/mark-attendance.jpg",
          alt: "Student list with controls to mark each student present or absent",
          caption: "Record daily student attendance",
        },
        {
          src: "Image/projects/attendance-tracker/attendance-report.jpg",
          alt: "Attendance report with student percentages and CSV export option",
          caption: "Review percentages and export the report",
        },
        {
          src: "Image/projects/attendance-tracker/student-attendance-detail.jpg",
          alt: "Individual attendance details with present and absent actions",
          caption: "View and update an individual student's attendance",
        },
        {
          src: "Image/projects/attendance-tracker/attendance-filters.jpg",
          alt: "Attendance filters for poor, medium, and excellent attendance",
          caption: "Filter students by attendance level",
        },
      ],
    },
    "tic-tac-toe": {
      title: "Interactive Tic-Tac-Toe",
      category: "Game",
      description:
        "A two-player Android game where players take turns placing X and O on a 3×3 board. The game shows whose turn it is, detects a win, and lets players restart.",
      technologies: "Kotlin, Jetpack Compose",
      features: [
        "Two-player turn-based gameplay for X and O.",
        "Tap empty board cells to place a mark.",
        "Detects a winning line and displays the result.",
        "Restart the game for another round.",
      ],
      screenshots: [
        {
          src: "Image/projects/tic-tac-toe/game-start.jpg",
          alt: "Tic-Tac-Toe start screen with an empty board and X to play",
          caption: "Start a new game",
        },
        {
          src: "Image/projects/tic-tac-toe/x-wins.jpg",
          alt: "Tic-Tac-Toe board showing X winning the top row",
          caption: "The game announces when X wins",
        },
        {
          src: "Image/projects/tic-tac-toe/game-complete.jpg",
          alt: "Completed Tic-Tac-Toe board with X shown as the winner",
          caption: "A completed game with the winner displayed",
        },
        {
          src: "Image/projects/tic-tac-toe/game-in-progress.jpg",
          alt: "Tic-Tac-Toe game in progress with X and O marks on the board",
          caption: "Take turns placing X and O",
        },
      ],
    },
    settlein: {
      title: "SettleIn – Relocation & Accommodation Platform",
      category: "Relocation Platform",
      description:
        "A relocation and accommodation app that helps students find rooms, PGs, and hostels in a new city, while giving property owners tools to manage listings and connect with tenants.",
      technologies: "Kotlin, Jetpack Compose, Firebase Auth, Cloud Firestore",
      features: [
        "Separate experiences for people looking for a place and property owners.",
        "Search for accommodation by city, area, type, budget, and amenities.",
        "Explore relocation services including moving, rental agreements, furniture, internet, and food.",
        "Student profiles with stay preferences, plus owner dashboards for property listings.",
        "Owner chats for direct communication between tenants and property owners.",
      ],
      screenshots: [
        {
          src: "Image/projects/settlein/welcome.jpg",
          alt: "SettleIn welcome screen with options for people looking for a place and property owners",
          caption: "Welcome to SettleIn",
        },
        {
          src: "Image/projects/settlein/student-home.jpg",
          alt: "SettleIn student home screen with local search, room listings, and accommodation categories",
          caption: "Search for places and browse accommodation categories",
        },
        {
          src: "Image/projects/settlein/search-preferences.jpg",
          alt: "Accommodation search preferences for location, room sharing, and amenities",
          caption: "Set location, room, and amenity preferences",
        },
        {
          src: "Image/projects/settlein/search-destination.jpg",
          alt: "Accommodation search form with destination, type, and budget settings",
          caption: "Choose a destination, accommodation type, and budget",
        },
        {
          src: "Image/projects/settlein/relocation-services.jpg",
          alt: "SettleIn relocation services including moving, rental agreements, internet, and furniture",
          caption: "Browse services for settling into a new home",
        },
        {
          src: "Image/projects/settlein/relocation-services-overview.jpg",
          alt: "Relocation Services screen showing moving, rental agreement, internet, and furniture options",
          caption: "Relocation services overview",
        },
        {
          src: "Image/projects/settlein/student-profile.jpg",
          alt: "Student profile with stay preferences and account settings",
          caption: "Manage a student profile and stay preferences",
        },
        {
          src: "Image/projects/settlein/owner-dashboard.jpg",
          alt: "Property owner dashboard for adding listings and viewing listing status",
          caption: "Property owner listing dashboard",
        },
        {
          src: "Image/projects/settlein/owner-chats.jpg",
          alt: "Owner Chats screen showing conversations with property owners",
          caption: "Chat with property owners",
        },
      ],
    },
  };

  let activeProject = projects["image-to-pdf"];
  let currentScreenshot = 0;

  const showScreenshot = (index) => {
    currentScreenshot = (index + activeProject.screenshots.length) % activeProject.screenshots.length;
    const screenshot = activeProject.screenshots[currentScreenshot];

    projectGalleryImage.src = screenshot.src;
    projectGalleryImage.alt = screenshot.alt;
    projectGalleryCaption.textContent = screenshot.caption;
    projectGalleryCount.textContent = `${currentScreenshot + 1} / ${activeProject.screenshots.length}`;

    projectGalleryThumbnails.querySelectorAll("button").forEach((thumbnail, thumbnailIndex) => {
      const isCurrent = thumbnailIndex === currentScreenshot;
      thumbnail.classList.toggle("is-active", isCurrent);
      thumbnail.setAttribute("aria-pressed", String(isCurrent));
    });
  };

  const renderProject = (project) => {
    projectDialogTitle.textContent = project.title;
    projectDialogCategory.textContent = project.category;
    projectDialogDescription.textContent = project.description;
    projectDialogTechnologies.textContent = project.technologies;
    projectDialogFeatures.replaceChildren(
      ...project.features.map((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        return item;
      })
    );

    projectGalleryThumbnails.replaceChildren(
      ...project.screenshots.map((screenshot, index) => {
        const thumbnail = document.createElement("button");
        const image = document.createElement("img");

        thumbnail.type = "button";
        thumbnail.className = "project-gallery-thumbnail";
        thumbnail.setAttribute("aria-label", `Show screenshot ${index + 1}: ${screenshot.caption}`);
        thumbnail.setAttribute("aria-pressed", String(index === currentScreenshot));
        thumbnail.classList.toggle("is-active", index === currentScreenshot);
        image.src = screenshot.src;
        image.alt = "";
        thumbnail.append(image);
        thumbnail.addEventListener("click", () => showScreenshot(index));
        return thumbnail;
      })
    );
  };

  document.querySelectorAll("[data-project-gallery]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const project = projects[trigger.dataset.projectGallery];

      if (!project) {
        console.error(`No project gallery found for "${trigger.dataset.projectGallery}".`);
        return;
      }

      activeProject = project;
      currentScreenshot = 0;
      renderProject(project);
      showScreenshot(currentScreenshot);
      projectDialog.showModal();
    });
  });

  projectDialog.querySelector(".project-dialog-close")?.addEventListener("click", () => {
    projectDialog.close();
  });

  projectDialog.querySelector(".gallery-previous")?.addEventListener("click", () => {
    showScreenshot(currentScreenshot - 1);
  });

  projectDialog.querySelector(".gallery-next")?.addEventListener("click", () => {
    showScreenshot(currentScreenshot + 1);
  });

  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });

  projectDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showScreenshot(currentScreenshot - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showScreenshot(currentScreenshot + 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      projectDialog.close();
    }
  });
}
