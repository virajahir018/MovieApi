let main = document.querySelector('main');
let input = document.querySelector('input');

async function getMovies(query) {
  let res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=b6286c39`)
  let data = await res.json();

  main.innerHTML = "";

  if (data.Search) {

    data.Search.forEach(movie => {

      const div = document.createElement("div");
      div.classList.add("movie")

      div.innerHTML = `

      <img src="${movie.Poster}" />
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
     `;

      main.append(div);

    });

  } else {

    main.innerHTML = "<h2>No movies found</h2>";
  }
}

getMovies("batman");

input.addEventListener("input", () => {

  if (input.value.trim() !== "") {

    getMovies(input.value);
  }

});
