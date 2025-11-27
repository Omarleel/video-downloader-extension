chrome.webRequest.onCompleted.addListener(
  (details) => {
    const url = details.url;

    if (url.includes(".m3u8")) {
      if (details.tabId >= 0) {
        chrome.tabs.sendMessage(details.tabId, {
          action: "streamDetectado",
          url: url,
          tipo: url.includes(".m3u8") ? "HLS Stream (M3U8)" : "Video MP4"
        }).catch(err => {
        });
      }
    }
  },
  { urls: ["<all_urls>"] }
);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "descargarVideo" && message.url) {
    chrome.downloads.download({ url: message.url, saveAs: true });
  }
});