const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [];

// Test route
app.get('/', (req, res) => {
    res.send('API is running');
});

app.get('/whoami', (req, res) => {
    res.json({ studentNumber: "2812316" });
});

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
});

app.post('/books', (req, res) => {
    const { id, title, details } = req.body;

    if (!id || !title) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const existingBook = books.find(b => b.id === id);
    if (existingBook) {
        return res.status(400).json({ error: "Book with this ID already exists" });
    }

    const newBook = {
        id,
        title,
        details: details || []
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const { title, details } = req.body;

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (title) book.title = title;
    if (details) book.details = details;

    res.json(book);
});

app.delete('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    books.splice(index, 1);
    res.status(204).send();
});

app.post('/books/:id/details', (req, res) => {
    const bookId = req.params.id;
    const { id, author, genre, publicationYear } = req.body;

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (!id || !author || !genre || !publicationYear) {
        return res.status(400).json({ error: "Missing required detail fields" });
    }

    book.details.push({ id, author, genre, publicationYear });
    res.status(201).json(book);
});

app.delete('/books/:id/details/:detailId', (req, res) => {
    const bookId = req.params.id;
    const detailId = req.params.detailId;

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: "Book or detail not found" });

    const detailIndex = book.details.findIndex(d => d.id === detailId);
    if (detailIndex === -1) return res.status(404).json({ error: "Book or detail not found" });

    book.details.splice(detailIndex, 1);
    res.status(204).send();
});

// SERVER STARTS LAST
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});