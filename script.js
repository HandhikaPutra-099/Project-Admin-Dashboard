const projectCards = [...document.querySelectorAll('.project-card')];
const searchInput = document.getElementById('search-input');
const sectionTitle = document.getElementById('section-title');

document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelector('.menu-item.active')?.classList.remove('active');
        item.classList.add('active');
        sectionTitle.textContent = item.dataset.section === 'Dashboard' ? 'My projects' : item.dataset.section;
    });
});

document.querySelectorAll('.favorite').forEach(button => {
    button.addEventListener('click', () => {
        button.classList.toggle('is-favorite');
        button.textContent = button.classList.contains('is-favorite') ? '★' : '☆';
    });
});

searchInput.addEventListener('input', event => {
    const query = event.target.value.toLowerCase().trim();
    projectCards.forEach(card => {
        card.hidden = query && !card.dataset.project.toLowerCase().includes(query);
    });
});

document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        const originalText = button.innerHTML;
        button.textContent = `${button.dataset.action} ready`;
        setTimeout(() => { button.innerHTML = originalText; }, 1100);
    });
});
