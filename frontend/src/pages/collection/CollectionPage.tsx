
import { useEffect, useState } from "react";

import {
    getBooks,
    getBookById,
    deleteBook
} from "../../api/booksApi";

import type {
    BookDto,
    BookGenre,
    BookQueryParams
} from "../../types/book"
import CreateBookModal from "../../features/create-book/ui/CreateBookModal";

const PAGE_SIZE = 5;

function CollectionPage() {
    const [books, setBooks] = useState<BookDto[]>([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [genre, setGenre] = useState("");
    const [author, setAuthor] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    const [bookId, setBookId] = useState("");
    const [foundBook, setFoundBook] = useState<BookDto | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showCreateModal, setShowCreateModal] = useState(false);

    const loadBooks = async () => {
        try {
            setLoading(true);
            setError("");

            const params: BookQueryParams = {
                page,
                size: PAGE_SIZE
            };

            if (genre) params.genre = genre as BookGenre;
            if (author.trim()) params.author = author.trim();

            if (sortBy) {
                params.sortBy = sortBy as BookQueryParams["sortBy"];
                params.sortOrder = sortOrder as "asc" | "desc";
            }

            const data = await getBooks(params);

            setBooks(data.items);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error(error);
            setError("Failed to load books.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let cancelled = false;

        const fetchBooks = async () => {
            try {
                const params: BookQueryParams = {
                    page,
                    size: PAGE_SIZE
                };

                if (genre) params.genre = genre as BookGenre;
                if (author.trim()) params.author = author.trim();

                if (sortBy) {
                    params.sortBy = sortBy as BookQueryParams["sortBy"];
                    params.sortOrder = sortOrder as "asc" | "desc";
                }

                const data = await getBooks(params);

                if (!cancelled) {
                    setBooks(data.items);
                    setTotalPages(data.totalPages);
                    setError("");
                }
            } catch (error) {
                console.error(error);

                if (!cancelled) {
                    setError("Failed to load books.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchBooks();

        return () => {
            cancelled = true;
        };
    }, [page, genre, author, sortBy, sortOrder]);

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmed) return;

        try {
            await deleteBook(id);

            setSuccess("Book deleted successfully!");
            setFoundBook(null);

            if (books.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                await loadBooks();
            }
        } catch (error) {
            console.error(error);
            setError("Failed to delete book.");
        }
    };

    const handleFindById = async () => {
        if (!bookId.trim() || Number(bookId) <= 0) {
            setError("Enter a valid book ID.");
            setFoundBook(null);
            return;
        }

        try {
            setError("");
            setSuccess("");

            const data = await getBookById(Number(bookId));

            setFoundBook(data);
        } catch (error) {
            console.error(error);
            setFoundBook(null);
            setError("Book not found.");
        }
    };

    const handleResetFilters = () => {
        setGenre("");
        setAuthor("");
        setSortBy("");
        setSortOrder("asc");
        setPage(1);
    };

    return (
        <div className="collection-page">
            <header className="page-header">
                <div>
                    <p className="page-subtitle">YOUR LIBRARY</p>
                    <h1>My Collection</h1>
                    <p className="page-description">
                        Manage and organize your books.
                    </p>
                </div>

                <button
                    className="btn-primary"
                    onClick={() => setShowCreateModal(true)}
                >
                    + Add new book
                </button>
            </header>
                {showCreateModal && (
                    <CreateBookModal
                        onClose={() => setShowCreateModal(false)}
                        onCreated={() => {
                            if (page !== 1) {
                                setPage(1);
                            } else {
                                loadBooks();
                            }
                        }}
                    />
                )}

            <section className="search-section">
                <div className="section-heading">
                    <div>
                        <p className="page-subtitle">QUICK SEARCH</p>
                        <h2>Find a book</h2>
                    </div>
                </div>

                <div className="id-search">
                    <input
                        type="number"
                        placeholder="Enter book ID..."
                        value={bookId}
                        onChange={(e) => setBookId(e.target.value)}
                    />

                    <button
                        className="btn-primary"
                        onClick={handleFindById}
                    >
                        Search
                    </button>
                </div>

                {foundBook && (
                    <div className="found-book">
                        <div>
                            <h3>{foundBook.title}</h3>
                            <p>{foundBook.authorFullName}</p>
                            <span>{foundBook.genre}</span>
                            <span>{foundBook.publishedYear}</span>
                        </div>

                        <button
                            className="btn-danger"
                            onClick={() => handleDelete(foundBook.id)}
                        >
                            Delete
                        </button>
                    </div>
                )}
            </section>
                
            <section className="collection-section">
                <div className="section-heading">
                    <div>
                        <p className="page-subtitle">ALL BOOKS</p>
                        <h2>Your collection</h2>
                    </div>

                    <button
                        className="btn-secondary"
                        onClick={handleResetFilters}
                    >
                        Reset filters
                    </button>
                </div>

                <div className="filters-panel">
                    <div className="filter-field">
                        <label>Genre</label>

                        <select
                            value={genre}
                            onChange={(e) => {
                                setGenre(e.target.value);
                                setPage(1);
                            }}
                        >
                            <option value="">All genres</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Classics">Classics</option>
                            <option value="Dystopia">Dystopia</option>
                            <option value="Poetry">Poetry</option>
                            <option value="Fantasy">Fantasy</option>
                        </select>
                    </div>

                    <div className="filter-field">
                        <label>Author</label>

                        <input
                            type="text"
                            placeholder="Search author..."
                            value={author}
                            onChange={(e) => {
                                setAuthor(e.target.value);
                                setPage(1);
                            }}
                        />
                    </div>

                    <div className="filter-field">
                        <label>Sort by</label>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="">Default</option>
                            <option value="title">Title</option>
                            <option value="year">Published year</option>
                            <option value="author">Author</option>
                            <option value="date">Date added</option>
                        </select>
                    </div>

                    <div className="filter-field">
                        <label>Order</label>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="asc">Ascending</option>
                            <option value="desc">Descending</option>
                        </select>
                    </div>
                </div>

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                {loading ? (
                    <p className="loading-message">Loading books...</p>
                ) : books.length === 0 ? (
                    <div className="empty-state">
                        <span>▤</span>
                        <h3>No books found</h3>
                        <p>Try changing your filters.</p>
                    </div>
                ) : (
                    <div className="book-grid">
                        {books.map((book) => (
                            <div className="book-card" key={book.id}>
                                <div className="book-card-top">
                                    <span className="book-id">
                                        #{book.id}
                                    </span>

                                    <span className="genre-badge">
                                        {book.genre}
                                    </span>
                                </div>

                                <h3>{book.title}</h3>

                                <p className="book-author">
                                    {book.authorFullName}
                                </p>

                                <div className="book-details">
                                    <div>
                                        <span>Published</span>
                                        <strong>{book.publishedYear}</strong>
                                    </div>

                                    <div>
                                        <span>Author age</span>
                                        <strong>
                                            {book.authorAgeAtPublication}
                                        </strong>
                                    </div>
                                </div>

                                <div className="book-card-actions">
                                    <button
                                        className="btn-secondary"
                                        disabled
                                        title="Editing will be added next"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn-danger"
                                        onClick={() => handleDelete(book.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="pagination">
                    <button
                        className="btn-secondary"
                        disabled={page === 1 || loading}
                        onClick={() => setPage(page - 1)}
                    >
                        ← Previous
                    </button>

                    <span>
                        Page <strong>{page}</strong> of{" "}
                        <strong>{totalPages}</strong>
                    </span>

                    <button
                        className="btn-secondary"
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage(page + 1)}
                    >
                        Next →
                    </button>
                </div>
            </section>
        </div>
    );
}

export default CollectionPage;
