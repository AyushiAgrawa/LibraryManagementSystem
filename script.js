const bookform = document.getElementById('book-form');
const bookList = document.getElementById('book-list').querySelector('tbody');

class Book{
    constructor(title, author, isbn){
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
}

class UI{
    static displayBooks(){
        const books = Store.getBooks();
        books.forEach(book => UI.addBookToList(book));
    }

    static addBookToList(book){
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td><button class = "delete">Delete</button></td>
         `;
        bookList.appendChild(row);

    }

    static deleteBook(b){
        if(b.classList.contains('delete')){
            b.parentElement.parentElement.remove();
        }
    }
}

class Store{
    static getBooks(){
        let books = localStorage.getItem('books');
        if(books === null){
            return [];
        }else{
            return JSON.parse(books);
        }
    }

    static addBook(book){
        const books = Store.getBooks();
        books.push(book);
        localStorage.setItem('books', JSON.stringify(books));
    }

    static removeBook(isbn){
        const books = Store.getBooks();
        const filtered = books.filter(book => book.isbn !== isbn);
        localStorage.setItem('books', JSON.stringify(filtered));
    }
}

document.addEventListener('DOMContentLoaded', UI.displayBooks);

bookform.addEventListener('submit', (e) =>{
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const isbn = document.getElementById('isbn').value;

    const book = new Book(title, author, isbn);
    UI.addBookToList(book);
    Store.addBook(book);

    bookform.reset();
});

bookList.addEventListener('click', (e) =>{
    UI.deleteBook(e.target);
    if(e.target.classList.contains('delete')){
        const isbn = e.target.parentElement.previousElementSibling.textContent;
        Store.removeBook(isbn);
    }
});