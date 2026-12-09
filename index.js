// const moviesHtml = document.querySelector('.movies__card--list');

// async function main(filter) {
//   const response = await fetch('https://ghibliapi.vercel.app/films');
//   const movieLists = await response.json();

//   if (filter === 'A-Z') {
//     movieLists.sort((a, b) => a.title.localeCompare(b.title));
//   } else if (filter === 'Z-A') {
//     movieLists.sort((a, b) => b.title.localeCompare(a.title));
//   }

//   moviesHtml.innerHTML = movieLists
//     .map((movie) => {
//       return `
//         <div class="movie__card">
//           <figure>
//             <img src="${movie.image}" alt="${movie.title}" onerror="this.style.display='none'">
//           </figure>
//           <h2 class="movie--title">
//             ${movie.title} (${movie.original_title})
//           </h2>
//           <p class="movie__year">
//             ${movie.release_date}
//           </p>
//         </div>
//       `;
//     })
//     .join('');
// }

// main();

// function filterMovies(event) {
//   main(event.target.value);
// }

// const searchInput = document.querySelector('.search-box__input');

// function searchItems(event) {
//   event.preventDefault();
//   currentSearch = searchInput.value;
//   updateMoviesDisplay();
// }

// searchInput.addEventListener('input', (event) => {
//   currentSearch = event.target.value;
//   updateMoviesDisplay();
// });


const moviesHtml = document.querySelector('.movies__card--list');
const searchInput = document.querySelector('.search-box__input');
const spinner = document.querySelector('#moviesSpinner');
let allMovies = [];
let currentSort = '';
let currentSearch = '';
let initialDynamicMovies = [];

function getDynamicSix(movies) {
  const copy = [...movies];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 6);
}

async function renderMovies(movies) {
  if (movies.length === 0) {
    moviesHtml.innerHTML = '<p class="movies__empty">No matching movies found.</p>';
    return;
  }

  const limitedMovies = movies.slice(0, 6);
  moviesHtml.innerHTML = limitedMovies
    .map((movie) => {
      return `
        <div class="movie__card">
          <figure>
            <img src="${movie.image}" alt="${movie.title}" onerror="this.style.display='none'">
          </figure>
          <h2 class="movie--title">
            ${movie.title} (${movie.original_title})
          </h2>
          <p class="movie__year">
            ${movie.release_date}
          </p>
        </div>
      `;
    })
    .join('');
    await delay(50000);
  moviesHtml.innerHTML = cardsHtml;
}

function updateMoviesDisplay() {
  const query = currentSearch.trim().toLowerCase();
  const sortOption = currentSort.trim();

  // If no search or sort is active, show the dynamic 6 movies for this load/refresh
  if (!query && !sortOption) {
    renderMovies(initialDynamicMovies);
    return;
  }

  let filtered = allMovies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(query) ||
      movie.original_title.toLowerCase().includes(query) ||
      movie.director.toLowerCase().includes(query) ||
      String(movie.release_date).includes(query)
    );
  });

  if (sortOption === 'A-Z') {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortOption === 'Z-A') {
    filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortOption === 'Oldest') {
    filtered = [...filtered].sort(
      (a, b) => Number(a.release_date) - Number(b.release_date)
    );
  }

  renderMovies(filtered);
}

async function main() {
    spinner.classList.add('movies__spinner--visible');
  const response = await fetch('https://ghibliapi.vercel.app/films');
  allMovies = await response.json();
  initialDynamicMovies = getDynamicSix(allMovies);
  spinner.classList.remove('movies__spinner--visible');
  updateMoviesDisplay();
}

function filterMovies(event) {
  currentSort = event.target.value;
  updateMoviesDisplay();
}

function searchItems(event) {
  event.preventDefault();
  currentSearch = searchInput.value;
  updateMoviesDisplay();
}

searchInput.addEventListener('input', (event) => {
  currentSearch = event.target.value;
  updateMoviesDisplay();
});

main();



