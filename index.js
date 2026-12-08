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

let allMovies = [];
let currentSort = '';
let currentSearch = '';

function renderMovies(movies) {
  if (movies.length === 0) {
    moviesHtml.innerHTML = '<p class="movies__empty">No matching movies found.</p>';
    return;
  }

  moviesHtml.innerHTML = movies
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
}

function updateMoviesDisplay() {
  const query = currentSearch.trim().toLowerCase();

  let filtered = allMovies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(query) ||
      movie.original_title.toLowerCase().includes(query) ||
      movie.director.toLowerCase().includes(query) ||
      movie.release_date.includes(query)
    );
  });

  if (currentSort === 'A-Z') {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  } else if (currentSort === 'Z-A') {
    filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
  }

  renderMovies(filtered);
}

async function main() {
  const response = await fetch('https://ghibliapi.vercel.app/films');
  allMovies = await response.json();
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