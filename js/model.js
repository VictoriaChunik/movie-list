const model = {
  movies: [],

  async searchMovies(query) {
    const API_KEY = 'fc7699ea';
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&type=movie&apikey=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
    const data = await response.json();
    if (data.Response === 'False') throw new Error(data.Error);
    return data.Search || [];
  },

  updateRating(id, rating) {
    const movie = this.movies.find(m => m.id === id);
    if (movie) {
      movie.rating = rating;
      this.saveToLocalStorage();
    }
  },

  addMovie(title, description, posterUrl = '') {
    const id = Math.random().toString(36).substr(2, 9);
    const newMovie = {
      id,
      title: title.trim(),
      description: description.trim(),
      posterUrl,
      rating: 0,
      createdAt: new Date().toISOString()
    }
    this.movies.unshift(newMovie);
    this.saveToLocalStorage();
    return newMovie;
  },

  deleteMovie(id) {
    this.movies = this.movies.filter((movie) => movie.id !== id);
    this.saveToLocalStorage();
  },

  getMovieById(id) {
    return this.movies.find(movie => movie.id === id);
  },

  getMoviesCount() {
    return this.movies.length;
  },

  saveToLocalStorage() {
    localStorage.setItem('movieList', JSON.stringify(this.movies));
  },

  loadFromLocalStorage() {
    const savedMovies = localStorage.getItem('movieList');
    if (savedMovies) {
      this.movies = JSON.parse(savedMovies);
    }
  }
}

// Загружаем данные при инициализации
model.loadFromLocalStorage();
