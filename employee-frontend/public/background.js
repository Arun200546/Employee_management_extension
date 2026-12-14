chrome.action.onClicked.addListener(async () => {
  const dashboardUrl = chrome.runtime.getURL('index.html');
  const existingTabs = await chrome.tabs.query({ url: `${dashboardUrl}*` });

  if (existingTabs.length > 0) {
    const targetTab = existingTabs[0];
    await chrome.tabs.update(targetTab.id, { active: true });
    if (targetTab.windowId != null) {
      await chrome.windows.update(targetTab.windowId, { focused: true });
    }
    return;
  }

  await chrome.tabs.create({ url: dashboardUrl });
});

