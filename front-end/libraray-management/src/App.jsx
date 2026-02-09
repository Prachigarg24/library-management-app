import { useState, useEffect } from "react";

const defaultBooks = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", status: "Available" },
  { id: 2, title: "Atomic Habits", author: "James Clear", status: "Reading" },
  { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", status: "Borrowed" },
  { id: 4, title: "Deep Work", author: "Cal Newport", status: "Available" },
  { id: 5, title: "Clean Code", author: "Robert C. Martin", status: "Reading" },
  { id: 6, title: "Sapiens", author: "Yuval Noah Harari", status: "Available" },
  { id: 7, title: "Zero to One", author: "Peter Thiel", status: "Borrowed" }
];

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Available");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Load data
  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books"));
    if (storedBooks && storedBooks.length > 0) {
      setBooks(storedBooks);
    } else {
      setBooks(defaultBooks);
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setBooks(
        books.map((book) =>
          book.id === editId
            ? { id: editId, title, author, status }
            : book
        )
      );
      setEditId(null);
    } else {
      setBooks([
        ...books,
        { id: Date.now(), title, author, status }
      ]);
    }

    setTitle("");
    setAuthor("");
    setStatus("Available");
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const editBook = (book) => {
    setTitle(book.title);
    setAuthor(book.author);
    setStatus(book.status);
    setEditId(book.id);
  };

  // Search + Sort
  const filteredBooks = books
    .filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title)
    );

  return (
    <div className="container">
      <h2>📚 Library Management</h2>

      {/* Search */}
      <input
        placeholder="Search book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Sort */}
      <select onChange={(e) => setSortOrder(e.target.value)}>
        <option value="asc">Sort A-Z</option>
        <option value="desc">Sort Z-A</option>
      </select>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Book Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author Name"
          value={author}
          required
          onChange={(e) => setAuthor(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Available">Available</option>
          <option value="Borrowed">Borrowed</option>
          <option value="Reading">Reading</option>
        </select>

        <button type="submit">
          {editId ? "Update Book" : "Add Book"}
        </button>
      </form>

      {/* Book List */}
      <ul>
        {filteredBooks.map((book) => (
          <li key={book.id}>
            <span>
              <b>{book.title}</b> – {book.author}
              <br />
              <small className={`status ${book.status.toLowerCase()}`}>
                {book.status}
              </small>
            </span>

            <div>
              <button onClick={() => editBook(book)}>Edit</button>
              <button onClick={() => deleteBook(book.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
