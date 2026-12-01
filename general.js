const axios = require("axios");

const baseURL = "http://localhost:5000";

// Get all books
async function getAllBooks() {
  try {
    const response = await axios.get(baseURL + "/");
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// Get book by ISBN
function getBooksByISBN(isbn) {
  return axios.get(baseURL + "/isbn/" + isbn)
    .then(response => console.log(response.data))
    .catch(error => console.error(error.message));
}

// Get books by author
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(
      baseURL + "/author/" + encodeURIComponent(author)
    );
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// Get books by title
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(
      baseURL + "/title/" + encodeURIComponent(title)
    );
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

getAllBooks();
getBooksByISBN(1);
getBooksByAuthor("Chinua Achebe");
getBooksByTitle("Things Fall Apart");
