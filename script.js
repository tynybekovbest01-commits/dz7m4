document.getElementById('search-button').addEventListener('click', function() {
    const query = document.getElementById('movie-input').value.trim();
    if (query === '') {
        alert('Пожалуйста, введите название фильма.');
        return;
    }

    const apiKey = '564727fa';
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const resultsDiv = document.getElementById('results');
            resultsDiv.innerHTML = '';

            if (data.Response === 'True') {
                data.Search.forEach(movie => {
                    const movieCard = document.createElement('div');
                    movieCard.className = 'movie-card';

                    const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image';
                    movieCard.innerHTML = `
                        <img src="${poster}" alt="${movie.Title}">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year}</p>
                    `;

                    resultsDiv.appendChild(movieCard);
                });
            } else {
                resultsDiv.innerHTML = '<p>Фильмы не найдены.</p>';
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            document.getElementById('results').innerHTML = '<p>Произошла ошибка при поиске.</p>';
        });
});