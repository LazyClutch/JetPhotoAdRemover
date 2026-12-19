const AUTHOR_URL = "https://www.jetphotos.com/photographer/101740";
const AUTHOR_MENU_ID = "author-lazy-clutch";

function ensureAuthorMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: AUTHOR_MENU_ID,
      title: "作者：@Lazy Clutch",
      contexts: ["action"]
    });
  });
}

chrome.runtime.onInstalled.addListener(ensureAuthorMenu);
chrome.runtime.onStartup.addListener(ensureAuthorMenu);
chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === AUTHOR_MENU_ID) {
    chrome.tabs.create({ url: AUTHOR_URL });
  }
});

ensureAuthorMenu();
