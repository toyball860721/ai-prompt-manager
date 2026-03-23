// AI Prompt Manager - Popup Script

let prompts = [];

// Load prompts from storage
function loadPrompts() {
  chrome.storage.local.get(['prompts'], (result) => {
    prompts = result.prompts || [];
    renderPrompts();
  });
}

// Render prompts list
function renderPrompts() {
  const list = document.getElementById('prompts-list');
  const empty = document.getElementById('empty-state');
  
  if (prompts.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  
  empty.style.display = 'none';
  list.innerHTML = prompts.map((prompt, index) => `
    <div class="prompt-card">
      <h3>${escapeHtml(prompt.title)}</h3>
      <div class="tags">
        ${prompt.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
      </div>
      <p>${escapeHtml(prompt.content.substring(0, 100))}${prompt.content.length > 100 ? '...' : ''}</p>
      <div style="display: flex; gap: 8px;">
        <button class="btn copy-btn" data-index="${index}">复制</button>
        <button class="btn btn-secondary edit-btn" data-index="${index}">编辑</button>
        <button class="btn btn-secondary delete-btn" data-index="${index}">删除</button>
      </div>
    </div>
  `).join('');
  
  // Add event listeners
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      copyToClipboard(prompts[index].content);
      e.target.textContent = '已复制!';
      setTimeout(() => e.target.textContent = '复制', 2000);
    });
  });
  
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      prompts.splice(index, 1);
      savePrompts();
    });
  });
}

// Save prompts to storage
function savePrompts() {
  chrome.storage.local.set({ prompts }, () => {
    renderPrompts();
  });
}

// Copy to clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

// Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const tabName = tab.dataset.tab;
    document.getElementById('prompts-content').style.display = tabName === 'prompts' ? 'block' : 'none';
    document.getElementById('categories-content').style.display = tabName === 'categories' ? 'block' : 'none';
    document.getElementById('premium-content').style.display = tabName === 'premium' ? 'block' : 'none';
  });
});

// Modal handling
const modal = document.getElementById('prompt-modal');
const addBtn = document.getElementById('add-prompt-btn');
const cancelBtn = document.getElementById('cancel-btn');
const saveBtn = document.getElementById('save-btn');

addBtn.addEventListener('click', () => {
  modal.classList.add('show');
});

cancelBtn.addEventListener('click', () => {
  modal.classList.remove('show');
});

saveBtn.addEventListener('click', () => {
  const title = document.getElementById('prompt-title').value;
  const content = document.getElementById('prompt-content').value;
  const category = document.getElementById('prompt-category').value;
  const tags = document.getElementById('prompt-tags').value.split(',').map(t => t.trim()).filter(t => t);
  
  if (!title || !content) {
    alert('请填写标题和内容');
    return;
  }
  
  prompts.push({ title, content, category, tags, createdAt: new Date().toISOString() });
  savePrompts();
  
  modal.classList.remove('show');
  document.getElementById('prompt-title').value = '';
  document.getElementById('prompt-content').value = '';
  document.getElementById('prompt-tags').value = '';
});

// Initialize
loadPrompts();
