const AUTHOR_URL = "https://www.jetphotos.com/photographer/101740";

document.getElementById("author-link").addEventListener("click", (event) => {
  event.preventDefault();
  chrome.tabs.create({ url: AUTHOR_URL });
});
