let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");
let spinnerContainer = document.getElementById("spinnerContainer");

function createAppendBook(book) {
    let containerEl = document.createElement("div");
    containerEl.classList.add("book-container");

    let bookImageEl = document.createElement("img");
    bookImageEl.src = book.imageLink;
    bookImageEl.alt = book.title || "Book Image";
    containerEl.appendChild(bookImageEl);

    let authorEl = document.createElement("p");
    authorEl.textContent = book.author;
    containerEl.appendChild(authorEl);

    searchResultsEl.appendChild(containerEl);
}

function displayBooksList(booksList) {
    searchResultsEl.innerHTML = ""; // clear previous results

    if (!booksList || booksList.length === 0) {
        let noResultsEl = document.createElement("p");
        noResultsEl.textContent = "No books found";
        searchResultsEl.appendChild(noResultsEl);
        return;
    }

    let headerEl = document.createElement("h3");
    headerEl.textContent = "Popular Books";
    headerEl.classList.add("w-100", "text-center", "mb-3");
    searchResultsEl.appendChild(headerEl);

    for (let book of booksList) {
        createAppendBook(book);
    }
}

function getLibraryBooks(searchVal) {
    spinnerContainer.style.display = "block"; // show spinner
    searchResultsEl.innerHTML = ""; // clear previous results

    const url = `https://apis.ccbp.in/book-store?title=${encodeURIComponent(searchVal)}`;
    const options = {
        method: "GET"
    };

    fetch(url, options)
        .then(response => {
            if (!response.ok) throw new Error("Network response was not ok");
            return response.json();
        })
        .then(jsonData => {
            spinnerContainer.style.display = "none"; // hide spinner
            const booksList = jsonData.search_results;
            displayBooksList(booksList);
        })
        .catch(error => {
            spinnerContainer.style.display = "none"; // hide spinner
            console.error("Error fetching books:", error);
            searchResultsEl.innerHTML = "<p class='text-danger'>Failed to fetch books. Please try again later.</p>";
        });
}

// Listen for Enter key press on the input field
searchInputEl.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const inputVal = searchInputEl.value.trim();
        if (inputVal !== "") {
            getLibraryBooks(inputVal);
        } else {
            searchResultsEl.innerHTML = "";
        }
    }
});