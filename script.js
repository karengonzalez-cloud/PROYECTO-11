// Configuración para Vercel o local
const API_KEY = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
    ? 'TU_LLAVE_LOCAL_AQUI' 
    : 'PROCESSED_BY_VERCEL'; 

const movieGrid = document.getElementById('movieGrid');

// Función para crear el diseño de la tarjeta
function createMovieCard(movie) {
    return `
        <div class="movie-card">
            <img src="https://via.placeholder.com/300x450" alt="Poster" class="poster">
            <div class="info">
                <h3 class="title">Película de Ejemplo</h3>
                <span class="rating">★ 9.0</span>
                <p class="overview">Sinopsis moderna: una historia intrigante diseñada con un estilo oscuro y limpio para tu proyecto universitario.</p>
            </div>
        </div>
    `;
}

// Renderizar 12 elementos por página
function renderMovies() {
    let content = '';
    for(let i = 0; i < 12; i++) {
        content += createMovieCard();
    }
    movieGrid.innerHTML = content;
}

renderMovies();