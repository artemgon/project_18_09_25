class MovieLibrary {
    constructor() {
        this.movies = [];
        this.filteredMovies = [];
        this.init();
    }

    async init() {
        await this.loadMovies();
        this.setupEventListeners();
        this.renderMovies();
        this.updateGenreFilter();
    }

    async loadMovies() {
        try {
            const response = await fetch('movies.json');
            this.movies = await response.json();
            this.filteredMovies = [...this.movies];
        } catch (error) {
            console.error('Error loading movies:', error);
            this.movies = [];
            this.filteredMovies = [];
        }
    }

    setupEventListeners() {
        document.getElementById('addMovieForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMovie();
        });

        document.getElementById('genreFilter').addEventListener('change', () => {
            this.filterMovies();
        });

        document.getElementById('sortFilter').addEventListener('change', () => {
            this.sortMovies();
        });

        document.getElementById('clearFilters').addEventListener('click', () => {
            this.clearFilters();
        });
    }

    addMovie() {
        const title = document.getElementById('title').value;
        const director = document.getElementById('director').value;
        const genre = document.getElementById('genre').value;
        const year = parseInt(document.getElementById('year').value);

        const newMovie = { title, director, genre, year };
        this.movies.push(newMovie);
        this.filteredMovies.push(newMovie);

        this.renderMovies();
        this.updateGenreFilter();
        document.getElementById('addMovieForm').reset();

        this.showNotification('Movie added successfully!');
    }

    filterMovies() {
        const genreFilter = document.getElementById('genreFilter').value;
        
        if (genreFilter) {
            this.filteredMovies = this.movies.filter(movie => 
                movie.genre.toLowerCase() === genreFilter.toLowerCase()
            );
        } else {
            this.filteredMovies = [...this.movies];
        }

        this.sortMovies();
    }

    sortMovies() {
        const sortFilter = document.getElementById('sortFilter').value;
        
        if (sortFilter === 'asc') {
            this.filteredMovies.sort((a, b) => a.year - b.year);
        } else if (sortFilter === 'desc') {
            this.filteredMovies.sort((a, b) => b.year - a.year);
        }

        this.renderMovies();
    }

    clearFilters() {
        document.getElementById('genreFilter').value = '';
        document.getElementById('sortFilter').value = '';
        this.filteredMovies = [...this.movies];
        this.renderMovies();
        this.showNotification('Filters cleared');
    }

    updateGenreFilter() {
        const genreFilter = document.getElementById('genreFilter');
        const currentValue = genreFilter.value;
        
        const genres = [...new Set(this.movies.map(movie => movie.genre))];
        
        genreFilter.innerHTML = '<option value="">All genres</option>';
        genres.forEach(genre => {
            const option = document.createElement('option');
            option.value = genre;
            option.textContent = genre;
            genreFilter.appendChild(option);
        });

        genreFilter.value = currentValue;
    }

    renderMovies() {
        const moviesList = document.getElementById('moviesList');
        
        if (this.filteredMovies.length === 0) {
            moviesList.innerHTML = '<p class="no-movies">No movies found</p>';
            return;
        }

        moviesList.innerHTML = this.filteredMovies.map(movie => `
            <div class="movie-card">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-director">Director: ${movie.director}</div>
                <div class="movie-genre">${movie.genre}</div>
                <div class="movie-year">${movie.year}</div>
            </div>
        `).join('');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MovieLibrary();
});