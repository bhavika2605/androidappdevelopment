const quotes = [
    "Believe in yourself.",
    "Success starts with self-discipline.",
    "Dream big and dare to fail.",
    "Stay positive, work hard, make it happen.",
    "Small steps every day."
];

let currentQuote = "";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function newQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    currentQuote = quotes[randomIndex];
    document.getElementById("quote").innerText = currentQuote;
}

function addFavorite() {
    if (currentQuote !== "" && !favorites.includes(currentQuote)) {
        favorites.push(currentQuote);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        displayFavorites();
    }
}

function displayFavorites() {
    const list = document.getElementById("favoriteList");
    list.innerHTML = "";

    favorites.forEach(quote => {
        let li = document.createElement("li");
        li.innerText = quote;
        list.appendChild(li);
    });
}

displayFavorites();

