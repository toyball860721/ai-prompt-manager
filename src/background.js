// AI Prompt Manager - Background Script

// Create context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'savePrompt',
    title: '保存为 AI 提示词',
    contexts: ['selection']
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'savePrompt' && info.selectionText) {
    // Open popup and pre-fill the content
    chrome.storage.local.set({ tempPrompt: info.selectionText });
    chrome.action.openPopup();
  }
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'savePrompt') {
    chrome.storage.local.get(['prompts'], (result) => {
      const prompts = result.prompts || [];
      prompts.push({
        title: request.title,
        content: request.content,
        category: 'other',
        tags: [],
        createdAt: new Date().toISOString()
      });
      chrome.storage.local.set({ prompts }, () => {
        sendResponse({ success: true });
      });
    });
    return true;
  }
});
