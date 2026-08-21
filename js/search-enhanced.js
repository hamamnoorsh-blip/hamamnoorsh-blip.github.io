// Enhanced Search Functionality
const articlesData = [
  {
    id: 1,
    title: 'أساسيات البرمجة: المفاهيم اللي لازم تفهمها الأول',
    slug: 'programming-basics',
    url: 'articles/programming-basics.html',
    description: 'المفاهيم الأساسية المشتركة بين كل لغات البرمجة',
    tags: ['basics', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 6,
    language: 'أساسيات'
  },
  {
    id: 2,
    title: 'مقدمة في SQL: أول استعلام تكتبه',
    slug: 'sql-basics',
    url: 'articles/sql-basics.html',
    description: 'تعلّم أساسيات SQL والاستعلامات الأساسية',
    tags: ['database', 'sql', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 7,
    language: 'SQL'
  },
  {
    id: 3,
    title: 'بناء أول صفحة HTML من الصفر',
    slug: 'html-basics',
    url: 'articles/html-basics.html',
    description: 'تعلّم بناء أول صفحة HTML',
    tags: ['html', 'markup', 'frontend', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 6,
    language: 'HTML'
  },
  {
    id: 4,
    title: 'تنسيق الصفحات باستخدام CSS من الصفر',
    slug: 'css-basics',
    url: 'articles/css-basics.html',
    description: 'تعلّم تنسيق الصفحات بـ CSS',
    tags: ['css', 'style', 'frontend', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 7,
    language: 'CSS'
  },
  {
    id: 5,
    title: 'مقدمة في JavaScript: أول خطوة نحو التفاعل',
    slug: 'js-basics',
    url: 'articles/js-basics.html',
    description: 'تعلّم JavaScript والبرمجة التفاعلية',
    tags: ['javascript', 'frontend', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 7,
    language: 'JavaScript'
  },
  {
    id: 6,
    title: 'مقدمة في SASS: CSS بقدرات أقوى',
    slug: 'sass-basics',
    url: 'articles/sass-basics.html',
    description: 'تعلّم SASS لتنسيق متقدم',
    tags: ['sass', 'css', 'style', 'frontend', 'متوسط'],
    difficulty: 'medium',
    readTime: 6,
    language: 'SASS'
  },
  {
    id: 7,
    title: 'مقدمة في TypeScript: جافاسكربت مع أمان أكتر',
    slug: 'ts-basics',
    url: 'articles/ts-basics.html',
    description: 'تعلّم TypeScript',
    tags: ['typescript', 'javascript', 'متوسط'],
    difficulty: 'medium',
    readTime: 6,
    language: 'TypeScript'
  },
  {
    id: 8,
    title: 'مقدمة في ++C: البوابة إلى البرمجة الجادة',
    slug: 'cpp-basics',
    url: 'articles/cpp-basics.html',
    description: 'تعلّم ++C',
    tags: ['cpp', 'c++', 'مبتدئ'],
    difficulty: 'medium',
    readTime: 6,
    language: 'C++'
  },
  {
    id: 9,
    title: 'مقدمة في PHP: لغة السيرفر الأشهر',
    slug: 'php-basics',
    url: 'articles/php-basics.html',
    description: 'تعلّم PHP',
    tags: ['php', 'backend', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 6,
    language: 'PHP'
  },
  {
    id: 10,
    title: 'مقدمة في Python: أسهل لغة للبدء بيها',
    slug: 'python-basics',
    url: 'articles/python-basics.html',
    description: 'تعلّم Python',
    tags: ['python', 'مبتدئ'],
    difficulty: 'easy',
    readTime: 6,
    language: 'Python'
  }
];

function searchArticles(query, filters = {}) {
  const q = query.toLowerCase();
  
  let results = articlesData.filter(article => {
    const matchesQuery = article.title.toLowerCase().includes(q) ||
                        article.description.toLowerCase().includes(q) ||
                        article.tags.some(tag => tag.toLowerCase().includes(q));
    
    const matchesDifficulty = !filters.difficulty || article.difficulty === filters.difficulty;
    const matchesLanguage = !filters.language || article.language === filters.language;
    const matchesTag = !filters.tag || article.tags.includes(filters.tag);
    
    return matchesQuery && matchesDifficulty && matchesLanguage && matchesTag;
  });
  
  return results;
}

function displaySearchResults(results, container) {
  if (!container) return;
  
  if (results.length === 0) {
    container.innerHTML = '<p style="color: var(--muted); text-align: center; padding: 20px;">لا توجد نتائج مطابقة 😔</p>';
    return;
  }
  
  container.innerHTML = results.map(article => `
    <a href="${article.url}" class="article-row" style="display: grid; grid-template-columns: 90px 1fr auto; gap: 18px; align-items: center; padding: 18px 20px; background: var(--bg-card); border: 1px solid var(--line); margin-bottom: 1px; transition: .15s;">
      <span class="idx mono" style="color: var(--muted); font-size: .8rem;">${String(article.id).padStart(3, '0')}</span>
      <div>
        <h4 style="font-size: 1rem; margin-bottom: 4px;">${article.title}</h4>
        <span class="meta" style="color: var(--muted); font-size: .8rem; font-family: 'JetBrains Mono',monospace;">${article.language} · ${article.readTime} دقائق</span>
      </div>
      <span class="pill" style="font-family:'JetBrains Mono',monospace; font-size:.7rem; padding:4px 10px; border-radius:20px; border:1px solid var(--line); color:var(--muted); white-space:nowrap;">${article.difficulty === 'easy' ? '🟢 سهل' : article.difficulty === 'medium' ? '🟡 متوسط' : '🔴 صعب'}</span>
    </a>
  `).join('');
}

// Initialize search on pages that have search
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const searchContainer = document.getElementById('searchResults');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const results = searchArticles(e.target.value);
      if (searchContainer) {
        displaySearchResults(results, searchContainer);
      }
    });
  }
});
