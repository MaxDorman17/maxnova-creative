/* Portfolio filter */
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('[data-category]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projects.forEach(p => {
      const cats = p.dataset.category || '';
      const show = filter === 'all' || cats.includes(filter);
      p.style.display = show ? '' : 'none';
    });
  });
});
