// Copy to Clipboard
function initCopyButtons() {
  document.querySelectorAll('.code-block').forEach((block) => {
    const bar = block.querySelector('.bar');
    if (!bar.querySelector('.code-copy-btn')) {
      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-copy-btn';
      copyBtn.textContent = '📋 نسخ';
      
      copyBtn.addEventListener('click', async () => {
        const code = block.querySelector('pre').textContent;
        try {
          await navigator.clipboard.writeText(code);
          copyBtn.textContent = '✅ تم النسخ!';
          setTimeout(() => {
            copyBtn.textContent = '📋 نسخ';
          }, 2000);
        } catch (err) {
          copyBtn.textContent = '❌ فشل';
        }
      });
      
      bar.appendChild(copyBtn);
    }
  });
}

// Dark/Light Mode Toggle
function initThemeToggle() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }
  
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      themeBtn.textContent = isLight ? '🌙' : '☀️';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initCopyButtons();
  initThemeToggle();
});
