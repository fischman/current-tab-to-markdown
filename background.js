chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-tab-as-markdown") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  const markdown = `[${tab.title}](${tab.url})`;
  await chrome.action.setPopup({
    popup: "popup.html#" + encodeURIComponent(markdown),
  });
  await chrome.action.openPopup();
});
