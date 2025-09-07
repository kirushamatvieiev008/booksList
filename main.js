const booksList = [
    {
        name: 'Пригоди Тома Соєра',
        year: 1876,
        photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Tom_Sawyer_1876_frontispiece.jpg/250px-Tom_Sawyer_1876_frontispiece.jpg',
    },
    {
        name: 'пригоди Гекльберрі Фінна',
        year: 1884,
        photo: 'https://static.yakaboo.ua/media/cloudflare/product/webp/600x840/c/o/cover_214_43.png',
    },
    {
        name: 'Янкі з Коннектикуту',
        year: 1889,
        year: 'https://static.yakaboo.ua/media/cloudflare/product/webp/600x840/i/m/img365_1_59.jpg',
    },
    {
        name: 'принц і жебрак',
        year: 1881,
        photo: 'https://static.yakaboo.ua/media/cloudflare/product/webp/600x840/4/6/461809_70342822.jpg',
    }
];

console.log(booksList);

const body = document.body;


const books = booksList.map((book) => {
    const bookItem = `<li>
      <h3>${book.name}</h3>
      <img src="${book.photo}" alt="book" /> year:${book.year}
    </li>`;
    return bookItem
}).join('')

console.log(books);

const listBooks = document.querySelector('.listBooks');
listBooks.innerHTML = books;