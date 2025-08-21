// Handles skipping ads and hiding distractions
function handleAds() {
  const video = document.querySelector("video");

  if (!video) return;

  // 1. Auto-click "Skip Ad" button if available
  const skipBtn = document.querySelector(".ytp-ad-skip-button");
  if (skipBtn) {
    skipBtn.click();
    console.log("⏭️ Skipped ad using button");
  }

  // 2. Detect non-skippable ad and force-finish it
  const adOverlay = document.querySelector(".ad-showing");
  if (adOverlay) {
    if (video.currentTime < video.duration) {
      video.currentTime = video.duration - 0.1; // jump to end instantly
      console.log("⚡ Forced non-skippable ad to end instantly");
    }
  }
}

// Hide comments if enabled
function hideComments() {
  chrome.storage.sync.get("hideComments", (data) => {
    if (data.hideComments) {
      const comments = document.getElementById("comments");
      if (comments) comments.style.display = "none";
    }
  });
}

// Hide recommendations if enabled
function hideRecommendations() {
  chrome.storage.sync.get("hideRecommendations", (data) => {
    if (data.hideRecommendations) {
      const related = document.getElementById("related");
      if (related) related.style.display = "none";
    }
  });
}

// Run every 500ms
setInterval(() => {
  handleAds();
  hideComments();
  hideRecommendations();
}, 500);
