if (chrome.sidePanel) {
  // Chrome
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch(console.error);
} else if (typeof browser !== "undefined" && browser.sidebarAction) {
  // Firefox
  browser.action.onClicked.addListener(() => {
    browser.sidebarAction.toggle();
  });
}