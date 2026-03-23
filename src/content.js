// AI Prompt Manager - Content Script

// Add quick action button on AI tool websites
const aiWebsites = [
  'chat.openai.com',
  'claude.ai',
  'poe.com',
  'coze.com'
];

if (aiWebsites.some(domain => window.location.hostname.includes(domain))) {
  // Add prompt insertion button
  const button = document.createElement('button');
  button.textContent = '📋 插入提示词';
  button.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    padding: 12px 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    z-index: 9999;
    box-shadow: 0 2px 8px rgba(102,126,234,0.4);
  `;
  
  button.addEventListener('click', () => {
    chrome.storage.local.get(['prompts'], (result) => {
      const prompts = result.prompts || [];
      if (prompts.length === 0) {
        alert('暂无提示词，请先在扩展中添加');
        return;
      }
      
      // Simple prompt selector
      const selected = prompt(
        '选择提示词（输入编号）:\n' + 
        prompts.map((p, i) => `${i + 1}. ${p.title}`).join('\n')
      );
      
      if (selected && prompts[selected - 1]) {
        const textarea = document.querySelector('textarea');
        if (textarea) {
          textarea.value = prompts[selected - 1].content;
          textarea.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    });
  });
  
  document.body.appendChild(button);
}
