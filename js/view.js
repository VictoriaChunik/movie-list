const view = {
  _searchResults: [],

  init() {
    this.renderMovies(model.movies);
    this.setupEventListeners();
  },

  setupEventListeners() {
    const form = document.querySelector('.form');
    const inputTitle = document.querySelector('.input-title');
    const inputDescription = document.querySelector('.input-description');
    const posterInput = document.getElementById('poster-url');
    const list = document.querySelector('.list');
    const results = document.getElementById('search-results');

    // отправка формы
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      controller.addMovie(inputTitle.value, inputDescription.value, posterInput.value);
      inputTitle.value = '';
      inputDescription.value = '';
      posterInput.value = '';
      inputTitle.focus();
    });

    // удаление и рейтинг — один обработчик на весь список
    list.addEventListener('click', (event) => {
      if (event.target.classList.contains('delete-button')) {
        const id = event.target.closest('.movie').id;
        if (confirm('Удалить этот фильм?')) {
          controller.deleteMovie(id);
        }
      }

      if (event.target.classList.contains('star')) {
        const id = event.target.closest('.movie').id;
        const rating = Number(event.target.dataset.star);
        controller.updateRating(id, rating);
      }
    });

    // клик по результату поиска — заполняет форму
    results.addEventListener('click', (event) => {
      const item = event.target.closest('.search-item');
      if (!item) return;

      const movie = this._searchResults[Number(item.dataset.index)];
      inputTitle.value = movie.Title || '';
      inputDescription.value = '';
      posterInput.value = (movie.Poster && movie.Poster !== 'N/A') ? movie.Poster : '';

      results.innerHTML = '';
      results.style.display = 'none';
      document.getElementById('search-input').value = '';
      inputTitle.focus();
    });
  },

  showSearchError(message) {
    const results = document.getElementById('search-results');
    results.style.display = 'block';
    results.innerHTML = `<li class="search-empty">⚠️ ${message}</li>`;
  },

  showSearchLoading() {
    const results = document.getElementById('search-results');
    results.style.display = 'block';
    results.innerHTML = '<li class="search-loading">Поиск...</li>';
  },

  renderSearchResults(movies) {
    const results = document.getElementById('search-results');
    this._searchResults = movies;

    if (movies.length === 0) {
      results.style.display = 'block';
      results.innerHTML = '<li class="search-empty">Ничего не найдено. Попробуйте на английском (например: Batman)</li>';
      return;
    }

    results.style.display = 'block';
    results.innerHTML = movies.map((movie, index) => {
      const title = this.escapeHtml(movie.Title || '');
      const year = movie.Year || '';
      const poster = (movie.Poster && movie.Poster !== 'N/A') ? movie.Poster : '';
      return `
        <li class="search-item" data-index="${index}">
          ${poster ? `<img src="${poster}" alt="${title}">` : ''}
          <span>${title}${year ? ` (${year})` : ''}</span>
        </li>
      `;
    }).join('');
  },

  renderMovies(movies) {
    const list = document.querySelector('.list');

    if (movies.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <p>🎬 Список пуст — найдите первый фильм!</p>
        </div>
      `;
      return;
    }

    list.innerHTML = movies.map(movie => {
      const stars = [1, 2, 3, 4, 5].map(star => `
        <span class="star ${movie.rating >= star ? 'active' : ''}" data-star="${star}">★</span>
      `).join('');

      return `
        <li id="${movie.id}" class="movie">
          ${movie.posterUrl ? `<img src="${movie.posterUrl}" class="movie-poster" alt="${this.escapeHtml(movie.title)}">` : ''}
          <div class="movie-info">
            <b class="movie-title">${this.escapeHtml(movie.title)}</b>
            <p class="movie-description">${this.escapeHtml(movie.description)}</p>
            <div class="movie-rating">${stars}</div>
          </div>
          <button class="delete-button" type="button">Удалить</button>
        </li>
      `;
    }).join('');
  },

  displayMessage(message, isError = false) {
    const messageBox = document.querySelector('.message-box');
    messageBox.textContent = message;
    messageBox.className = isError ? 'message-box error' : 'message-box success';
    setTimeout(() => {
      messageBox.textContent = '';
      messageBox.className = 'message-box';
    }, 3000);
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}