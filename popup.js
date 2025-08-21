document.addEventListener("DOMContentLoaded", () => {
  const hideComments = document.getElementById("hideComments");
  const hideRecommendations = document.getElementById("hideRecommendations");

  // Load saved settings
  chrome.storage.sync.get(["hideComments", "hideRecommendations"], (data) => {
    hideComments.checked = data.hideComments || false;
    hideRecommendations.checked = data.hideRecommendations || false;
  });

  // Save changes
  hideComments.addEventListener("change", () => {
    chrome.storage.sync.set({ hideComments: hideComments.checked });
  });

  hideRecommendations.addEventListener("change", () => {
    chrome.storage.sync.set({ hideRecommendations: hideRecommendations.checked });
  });
});
