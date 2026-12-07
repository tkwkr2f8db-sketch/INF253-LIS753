
/* Library Adventures JavaScript */

// List of reading ideas
const books = [
    "Read a mystery novel",
    "Explore a fantasy adventure",
    "Choose a book about science",
    "Read a Christmas story",
    "Discover a new author",
    "Read a book about space"
];

// Get the button and message elements
const button = document.getElementById("reading-button");
const message = document.getElementById("reading-message");

// Add a click event to the button
if (button && message) {

    button.addEventListener("click", function() {

        // Choose a random reading idea
        const randomIndex = Math.floor(
            Math.random() * books.length
        );

        // Display the reading idea
        message.textContent =
            "Your reading idea: " + books[randomIndex];

        // Show the message
        message.hidden = false;

    });

}

// Display the current year in the footer
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

