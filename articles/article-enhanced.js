// Copy to Clipboard Functionality
function initCopyButtons() {
  document.querySelectorAll('.code-block').forEach((block) => {
    const bar = block.querySelector('.bar');
    if (!bar.querySelector('.code-copy-btn')) {
      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-copy-btn';
      copyBtn.textContent = '📋 نسخ';
      copyBtn.title = 'انسخ الكود';
      
      copyBtn.addEventListener('click', async () => {
        const code = block.querySelector('pre').textContent;
        try {
          await navigator.clipboard.writeText(code);
          copyBtn.textContent = '✅ تم النسخ!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = '📋 نسخ';
            copyBtn.classList.remove('copied');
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

// Quiz Functionality
function initQuiz() {
  document.querySelectorAll('.quiz-section').forEach((quiz) => {
    const options = quiz.querySelectorAll('.quiz-option');
    options.forEach((option, index) => {
      option.addEventListener('click', () => {
        const isCorrect = option.dataset.correct === 'true';
        
        options.forEach(opt => {
          opt.classList.remove('selected', 'correct', 'incorrect');
        });
        
        if (isCorrect) {
          option.classList.add('correct');
          showFeedback(quiz, 'correct', '✅ صحيح! إجابة ممتازة');
        } else {
          option.classList.add('incorrect');
          const correctOption = quiz.querySelector('[data-correct="true"]');
          correctOption.classList.add('correct');
          showFeedback(quiz, 'incorrect', '❌ غير صحيح، لكن الآن تعرف الإجابة الصحيحة!');
        }
      });
    });
  });
}

function showFeedback(quiz, type, message) {
  let feedback = quiz.querySelector('.quiz-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = `quiz-feedback ${type}`;
    quiz.appendChild(feedback);
  }
  feedback.textContent = message;
  feedback.className = `quiz-feedback ${type}`;
}

// Progress Bar
function initProgressBar() {
  const articles = [
    'programming-basics',
    'sql-basics',
    'html-basics',
    'css-basics',
    'js-basics',
    'sass-basics',
    'ts-basics',
    'cpp-basics',
    'php-basics',
    'python-basics'
  ];
  
  const currentArticle = window.location.pathname.split('/').pop().replace('.html', '');
  const currentIndex = articles.indexOf(currentArticle);
  const progress = currentIndex >= 0 ? ((currentIndex + 1) / articles.length) * 100 : 0;
  
  const progressBar = document.querySelector('.progress-fill');
  if (progressBar) {
    progressBar.style.width = progress + '%';
    const label = document.querySelector('.progress-label');
    if (label) {
      label.innerHTML = `<span>📚 تقدمك في المسار</span><span>${Math.round(progress)}%</span>`;
    }
  }
}

// Share Article
function initShareButtons() {
  document.querySelectorAll('.share-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const type = btn.dataset.share;
      const url = window.location.href;
      const title = document.querySelector('h1')?.textContent || 'مقالة Hamam Tech';
      
      if (type === 'twitter') {
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
      } else if (type === 'facebook') {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
      } else if (type === 'copy') {
        navigator.clipboard.writeText(url);
        btn.textContent = '✅ تم النسخ';
        setTimeout(() => { btn.textContent = '🔗 نسخ الرابط'; }, 2000);
      }
    });
  });
}

// Keyboard Shortcuts
function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + L: Theme Toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
      e.preventDefault();
      document.querySelector('.theme-toggle')?.click();
    }
  });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  initCopyButtons();
  initThemeToggle();
  initQuiz();
  initProgressBar();
  initShareButtons();
  initKeyboardShortcuts();
});
