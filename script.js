// Get references to HTML elements
const audioPlayer = document.getElementById("audioPlayer");
const playPauseButton = document.getElementById("playPauseButton");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const trackNameElement = document.getElementById("trackName");
const trackImageElement = document.getElementById("trackImage");
const restartButton = document.getElementById("restartButton");

// Define the audio files with names
const audioFiles = [
  {
    name: "Creed - One Last Breath",
    src: "music/Creed - One Last Breath (Official Video).mp3",
    image: "trackimages/creed.jpg",
  },
  {
    name: "Aadat Unplugged",
    src: "music/Aadat Unplugged.mp3",
    image: "trackimages/aadat.jpg",
  },
  {
    name: "ACDC - Thunderstruck",
    src: "music/ACDC - Thunderstruck (Live At River Plate, December 2009).mp3",
    image: "trackimages/acdc-thunderstruck.jpg",
  },
  {
    name: "Guns N Roses-Sweet Child O-Mine ",
    src: "music/Guns N Roses - Sweet Child O Mine.mp3",
    image: "trackimages/sweet-child-o-mine.jpg",
  },
  {
    name: "Baari",
    src: "music/Baari.mp3",
    image: "trackimages/bilal.jpeg",
  },
];

// Initialize variables
let currentTrack = 0;
let isPlaying = false;

// ===== SMOOTH SCROLLING FUNCTIONALITY =====

// Function to smoothly scroll to any section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Add highlight effect to the section
    section.classList.add("highlight-section");

    // Remove highlight after 2 seconds
    setTimeout(() => {
      section.classList.remove("highlight-section");
    }, 2000);
  }
}

// Function to scroll to music player and auto-play
function scrollToPlayerAndPlay() {
  const playerSection = document.querySelector(".player-section");
  if (playerSection) {
    playerSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Add highlight effect
    playerSection.classList.add("highlight-section");

    // Auto-play the music
    if (!isPlaying) {
      setTimeout(() => {
        togglePlayPause();
      }, 500);
    }

    // Remove highlight after 2 seconds
    setTimeout(() => {
      playerSection.classList.remove("highlight-section");
    }, 2000);
  }
}

// ===== EVENT LISTENERS FOR NAVIGATION =====

// Add IDs to sections for easy navigation
document.addEventListener("DOMContentLoaded", function () {
  // Add IDs to sections if they don't have them
  const sections = {
    ".hero": "home",
    ".features": "features",
    ".player-section": "player",
    ".playlist-section": "playlists",
    ".subscription": "subscription",
  };

  // Apply IDs to sections
  Object.keys(sections).forEach((selector) => {
    const element = document.querySelector(selector);
    if (element && !element.id) {
      element.id = sections[selector];
    }
  });

  // Set up navigation links
  setupNavigation();
});

// Function to set up all navigation event listeners
function setupNavigation() {
  // Get "Start Free Trial" button from hero section
  const trialBtn = document.querySelector(".hero .btn-primary");
  if (trialBtn) {
    trialBtn.addEventListener("click", scrollToPlayerAndPlay);
  }

  // Get "View Plans" button from hero section
  const viewPlansBtn = document.querySelector(".hero .btn-outline");
  if (viewPlansBtn) {
    viewPlansBtn.addEventListener("click", function () {
      scrollToSection("subscription");
    });
  }

  // Get "Sign Up Free" button from header
  const signUpBtn = document.querySelector(".auth-buttons .btn-primary");
  if (signUpBtn) {
    signUpBtn.addEventListener("click", scrollToPlayerAndPlay);
  }

  // Get "Try Free for 30 Days" button from premium plan
  const premiumTrialBtn = document.querySelector(
    ".pricing-card.featured .btn-primary"
  );
  if (premiumTrialBtn) {
    premiumTrialBtn.addEventListener("click", scrollToPlayerAndPlay);
  }

  // Set up navigation menu links
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const linkText = link.textContent.toLowerCase();

      // Map navigation items to section IDs - FIXED VERSION
      const sectionMap = {
        home: "home",
        discover: "features",
        player: "player", // This line was missing!
        playlists: "playlists",
        premium: "subscription",
      };

      const targetSection = sectionMap[linkText];
      if (targetSection) {
        scrollToSection(targetSection);
      }
    });
  });
}

// ===== MUSIC PLAYER FUNCTIONALITY =====

// Function to update the track name and image
function updateTrackName() {
  trackNameElement.textContent = audioFiles[currentTrack].name;
  trackImageElement.src = audioFiles[currentTrack].image;
}

// Function to toggle play/pause
function togglePlayPause() {
  if (isPlaying) {
    audioPlayer.pause();
    isPlaying = false;
    playPauseButton.classList.remove("fa-pause");
    playPauseButton.classList.add("fa-play");
  } else {
    audioPlayer.play();
    isPlaying = true;
    playPauseButton.classList.remove("fa-play");
    playPauseButton.classList.add("fa-pause");
  }
}

// Event listener for play/pause button
playPauseButton.addEventListener("click", togglePlayPause);

// Event listener for next button
nextButton.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % audioFiles.length;
  audioPlayer.src = audioFiles[currentTrack].src;
  updateTrackName();
  if (isPlaying) {
    audioPlayer.play();
  }
});

// Event listener for previous button
prevButton.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + audioFiles.length) % audioFiles.length;
  audioPlayer.src = audioFiles[currentTrack].src;
  updateTrackName();
  if (isPlaying) {
    audioPlayer.play();
  }
});

// Auto-play next track when current track ends
audioPlayer.addEventListener("ended", () => {
  currentTrack = (currentTrack + 1) % audioFiles.length;
  audioPlayer.src = audioFiles[currentTrack].src;
  updateTrackName();
  if (isPlaying) {
    audioPlayer.play();
  }
});

// "Restart Song"
function restartSong() {
  audioPlayer.currentTime = 0; // Rewind to start
  audioPlayer.play(); // Play the song
  isPlaying = true; // Update state if you're using isPlaying
  playPauseButton.classList.remove("fa-play");
  playPauseButton.classList.add("fa-pause");
}
restartButton.addEventListener("click", restartSong);

// Initial track name update
updateTrackName();
