import { useState } from "react";
import type { BookDto, BookGenre, CreateBookRequest } from "../../../types/book";
import { updateBook } from "../../../api/booksApi";

interface EditBookModalProps {
    book: BookDto;
    onClose: () => void;
    onCreated: () => void;
}

function CreateBookModal({ book, onClose, onCreated }: EditBookModalProps) {
    const [title, setTitle] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [birthYear, setBirthYear] = useState("");
    const [publishedYear, setPublishedYear] = useState("");
    const [genre, setGenre] = useState<BookGenre>("Fiction");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setLoading(true);
        setError("");

        const book: CreateBookRequest = {
            title,
            genre,
            publishedYear: Number(publishedYear),
            author: {
                firstName,
                lastName,
                birthYear: Number(birthYear)
            }
        };

        try {
            await createBook(book);
            onCreated();
            onClose();
        } catch {
            setError("Failed to create book. Check the entered data.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(event) => event.stopPropagation()}>
                <div className="modal-header">
                    <div>
                        <h2>Add New Book</h2>
                        <p>Enter the book and author information</p>
                    </div>

                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Book Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Enter book title"
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>First Name</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(event) => setFirstName(event.target.value)}
                                placeholder="First name"
                                maxLength={50}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Last Name</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(event) => setLastName(event.target.value)}
                                placeholder="Last name"
                                maxLength={50}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Author Birth Year</label>
                            <input
                                type="number"
                                value={birthYear}
                                onChange={(event) => setBirthYear(event.target.value)}
                                min="1"
                                max="2100"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Publication Year</label>
                            <input
                                type="number"
                                value={publishedYear}
                                onChange={(event) => setPublishedYear(event.target.value)}
                                min="1000"
                                max="2100"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Genre</label>
                        <select
                            value={genre}
                            onChange={(event) => setGenre(event.target.value as BookGenre)}
                        >
                            <option value="Fiction">Fiction</option>
                            <option value="Classics">Classics</option>
                            <option value="Dystopia">Dystopia</option>
                            <option value="Poetry">Poetry</option>
                            <option value="Fantasy">Fantasy</option>
                        </select>
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Book"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateBookModal;