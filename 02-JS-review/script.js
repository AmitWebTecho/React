const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
      "amit",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}

//Destructuring
const books = getBooks();
const book = getBook(1);
// const title = book.title;
// const author = book.author;
/*
//to get each data we have to right each line as above but in destructuing its possible in single line
const { title, author, pages, publicationDate, genres, hasMovieAdaptation } = book; // this is object array so getting value on the basis of key

console.log(title, author, pages, publicationDate, genres, hasMovieAdaptation);

//here is second type of data destructuring
// const firstGenre = genres[0];
// const secondGenre = genres[1];

const [firstGenre, secondGenre, ...otherGenres] = genres; // this is index array so getting valueo n the basis of index

console.log(firstGenre, secondGenre, otherGenres);

//SPREAD operator use

const newGenres = [...genres, "New genres value"];

// SPREAD for object array

const updatedBook = {
  ...book,
  //adding new properties
  moveiPublicationDate: "2022-12-23",
  // overwriting exisiting properties
  pages: 1210,
};

//LITERALS
const summary = `${title} is a book ${4 + 5} with ${pages} no of pages`;

//Ternaarie Operator
const numberOfPAges = pages > 1000 ? "More the thousand" : "Less then thousand";

// //Terditional Way to write a function
// function getYear(str) {
//   return str.split("-")[0];
// }

//Arrow Function
const getYear = (str) => str.split("-")[0];

console.log(getYear(publicationDate));

// for multiple line of code in arrow function

const getYearTwo = (str) => {
  return str.split("-")[0];
};

console.log(getYearTwo(publicationDate));

//Short Circuiting

console.log(true && "Some String");
console.log(true && 5 == 5);
console.log(1 && 5 == 5);

//fasly: 0, '', null, undefined are also treat as a false in JS
console.log(false && "Some String");
console.log(false && 5 == 5);
console.log(true && 5 == 2);
console.log(0 && 5 == 2);

console.log(true || "Some String");
console.log(true || 5 == 5);
console.log(1 || 5 == 5);

//fasly: 0, '', null, undefined are also treat as a false in JS
console.log(false || "Some String");
console.log(false || 5 == 5);
console.log(true || 5 == 2);
console.log(0 || 5 == 2);

//nullish coalescing operator

console.log(false ?? "Some String");
console.log(false ?? 5 == 5);
console.log(true ?? 5 == 2);
console.log(0 ?? 5 == 2);
console.log("" ?? 5 == 2);
console.log(null ?? 5 == 2);
//console.log(undefine ?? 5 == 5);

//Optional Chaining

function getTotalReviewCount(data) {
  const goodread = data.reviews?.goodreads?.reviewsCount ?? 0;
  const librarything = data.reviews?.librarything?.reviewsCount ?? 0;
  return goodread + librarything;
}

console.log(getTotalReviewCount(book));

//ARRAY MAP FUNCTION

//normal example
const x = [1, 2, 3, 4, 5].map((el) => el * 2);



const titleArray = books.map((book) => book.title);

const essentialData = books.map((book) => ({
  author: book.author,
  title: book.title,
}));

essentialData;

//ARRAY FILTER FUNCTION

const longBookWithMovie = books
  .filter((book) => book.pages > 500)
  .filter((book) => book.hasMovieAdaptation);

const adventureBook = books
  .filter((book) => book.genres.includes("adventure"))
  .map((book) => book.title);

//ARRAY REDUCE METHOD
const totalAllBookPages = books.reduce((acc, book) => acc + book.pages, 0);
totalAllBookPages;
// in first execustion of call back function accumulator 'acc' value is zero as we define in the end of the function
// and after first exicution accumulator value will upated to the return value , means '0' with the replace with the result value
// so on.

//ARRAY SORT METHOD
const arrayOne = [1, 7, 4, 2, 5, 6, 9, 0, 3, 8];
const ascSort = arrayOne.sort((a, b) => a - b);

ascSort;
arrayOne;

//if we use slice then it will not sort original array and original array will remaine same
const arrayTwo = [1, 7, 4, 2, 5, 6, 9, 0, 3, 8];
const descSort = arrayTwo.slice().sort((a, b) => b - a);

descSort;
arrayTwo;

//example with real life data

const sortByPages = books.slice().sort((a, b) => b.pages - a.pages);
sortByPages;

// 1) add new data in an array
const newBook = {
  id: 6,
  title: "Harry Potter and the Chamber of Secrets",
  author: "J. K. Rowling",
};

const bookAfterAdd = [...books, newBook];
bookAfterAdd;

// 2) Delete data from an array

const bookAfterDelete = bookAfterAdd.filter((book) => book.id !== 3);
bookAfterDelete;

// 3) Update data from an array

const bookAfterUpdate = bookAfterDelete.map((book) => ({
  ...book,
  pages: (book?.pages ?? 0) + 100,
}));
bookAfterUpdate;
*/
//JavaScriot Promises
fetch("https://jsonplaceholder.typicode.com/todos")
  .then((res) => res.json())
  .then((data) => console.log(data));

console.log("here");

//async / await

async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const toDoList = await res.json();
  console.log(toDoList);
  console.log("hi");
}

getTodos();
