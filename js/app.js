function init() {
  view.init();

  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');

  searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) controller.searchMovies(query);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) controller.searchMovies(query);
    }
  });

  document.addEventListener('click', (e) => {
    const searchResults = document.getElementById('search-results');
    if (!e.target.closest('.search-section')) {
      searchResults.innerHTML = '';
      searchResults.style.display = 'none';
    }
  });
}

document.addEventListener('DOMContentLoaded', init);