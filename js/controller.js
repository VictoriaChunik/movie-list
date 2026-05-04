const controller = {
  async searchMovies(query) {
    try {
      view.showSearchLoading();
      const results = await model.searchMovies(query);
      view.renderSearchResults(results);
    } catch (err) {
      console.error('Search error:', err);
      view.showSearchError(err.message);
    }
  },

  addMovie(title, description, posterUrl = '') {
    if (title.trim() !== '' && description.trim() !== '') {
      model.addMovie(title, description, posterUrl);
      view.renderMovies(model.movies);
      view.displayMessage('✅ Фильм добавлен успешно!');
    } else {
      view.displayMessage('❌ Заполните все поля!', true);
    }
  },

  updateRating(id, rating) {
    model.updateRating(id, rating);
    view.renderMovies(model.movies);
  },

  deleteMovie(id) {
    const movie = model.getMovieById(id);
    if (movie) {
      model.deleteMovie(id);
      view.renderMovies(model.movies);
      view.displayMessage('🗑️ Фильм успешно удалён!');
    }
  }
}