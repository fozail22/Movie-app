async function movie(name) {
  try {
    let response = await fetch(
      `https://www.omdbapi.com/?apikey=8188a3f9&t=${name}`,
    );

    let data = await response.json();

    document.getElementById("title").innerText = data.Title;
    document.getElementById("year").innerText = data.Year;
    document.getElementById("rating").innerText = data.Rated;
    document.getElementById("duration").innerText = data.Runtime;
    document.getElementById("genre").innerText = data.Genre;
    document.getElementById("director").innerText = data.Director;
    document.getElementById("stars").innerText = data.Actors;
    document.getElementById("poster").src = data.Poster;
  } catch (e) {
    console.log("Error", e);
  }
}

movie("Avatar");

document.getElementById("button").addEventListener("click", function () {
  let movieName = document.getElementById("SearchBox").value;
  movie(movieName);
});
