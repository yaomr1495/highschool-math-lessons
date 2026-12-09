(function () {
  document.documentElement.classList.add('js-enabled');
  const catalog = window.MATH_CATALOG || { lessons: [] };
  const lessons = catalog.lessons || [];

  const filterEl = document.getElementById('topic-filters');
  const searchEl = document.getElementById('search-input');
  const gridEl = document.getElementById('lesson-grid');
  const countEl = document.getElementById('result-count');
  const totalCountEl = document.getElementById('metric-lessons');
  const topicCountEl = document.getElementById('metric-topics');

  const topics = ['全部', ...Array.from(new Set(lessons.map(item => item.topic)))];
  let activeTopic = '全部';
  let query = '';

  if (totalCountEl) totalCountEl.textContent = String(lessons.length);
  if (topicCountEl) topicCountEl.textContent = String(Math.max(0, topics.length - 1));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderFilters() {
    filterEl.innerHTML = topics
      .map(topic => {
        const isActive = topic === activeTopic;
        return `<button type="button" class="chip${isActive ? ' active' : ''}" data-topic="${escapeHtml(topic)}" aria-pressed="${isActive}">${escapeHtml(topic)}</button>`;
      })
      .join('');
  }

  function matches(lesson) {
    if (activeTopic !== '全部' && lesson.topic !== activeTopic) return false;
    if (!query) return true;
    const haystack = [
      lesson.code,
      lesson.title,
      lesson.topic,
      lesson.questionType,
      lesson.grade,
      lesson.summary,
      ...(lesson.tags || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  }

  function renderLessons() {
    const filtered = lessons.filter(matches);
    countEl.textContent =
      filtered.length === lessons.length
        ? `共 ${lessons.length} 节交互课件`
        : `筛选出 ${filtered.length} / ${lessons.length} 节课件`;

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p>没有找到与「${escapeHtml(query)}」匹配的课件。</p>
          <button type="button" class="btn" id="clear-filter">重置筛选条件</button>
        </div>
      `;
      const clearBtn = document.getElementById('clear-filter');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          activeTopic = '全部';
          query = '';
          searchEl.value = '';
          renderFilters();
          renderLessons();
        });
      }
      return;
    }

    gridEl.innerHTML = filtered
      .map(lesson => {
        const highlights = (lesson.highlights || [])
          .map(item => `<span class="meta-pill">${escapeHtml(item)}</span>`)
          .join('');
        const downloadAttr = lesson.downloadName
          ? ` download="${escapeHtml(lesson.downloadName)}"`
          : ' download';
        return `
          <article class="lesson-card">
            <div class="card-preview">
              <div class="card-badges">
                <span class="topic-badge">${escapeHtml(lesson.topic)} · ${escapeHtml(lesson.questionType)}</span>
                <span class="code-badge">${escapeHtml(lesson.code)} · ${escapeHtml(lesson.duration)}</span>
              </div>
              <a href="${escapeHtml(lesson.file)}" aria-label="打开课件：${escapeHtml(lesson.title)}">
                ${lesson.previewSvg || ''}
              </a>
            </div>
            <div class="card-body">
              <h3 class="card-title">
                <a href="${escapeHtml(lesson.file)}">${escapeHtml(lesson.code)}｜${escapeHtml(lesson.title)}</a>
              </h3>
              <p class="card-summary">${escapeHtml(lesson.summary)}</p>
              <div class="card-tags">
                ${highlights}
                <span class="meta-pill">${escapeHtml(lesson.grade)}</span>
              </div>
              <div class="card-actions">
                <a class="btn btn-primary" href="${escapeHtml(lesson.file)}">打开交互课件</a>
                <a class="btn btn-secondary" href="${escapeHtml(lesson.file)}"${downloadAttr} title="下载单文件 HTML，无网络也能在教室电脑直接打开">下载离线版</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  filterEl.addEventListener('click', event => {
    const btn = event.target.closest('button[data-topic]');
    if (!btn) return;
    activeTopic = btn.getAttribute('data-topic') || '全部';
    renderFilters();
    renderLessons();
  });

  searchEl.addEventListener('input', event => {
    query = event.target.value.trim().toLowerCase();
    renderLessons();
  });

  renderFilters();
  renderLessons();
})();
