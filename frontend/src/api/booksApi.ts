import api from "./axios";

import type {
    BookDto,
    BookStatsDto,
    CreateBookRequest,
    PagedResult,
    BookQueryParams
} from "../types/book";

export const getBooks = async (
    params: BookQueryParams = {}
): Promise<PagedResult<BookDto>> => {
    const response = await api.get("/books", {
        params
    });

    return response.data;
};

export const getBookById = async (
    id: number
): Promise<BookDto> => {
    const response = await api.get(`/books/${id}`);

    return response.data;
};

export const createBook = async (
    book: CreateBookRequest
): Promise<BookDto> => {
    const response = await api.post("/books", book);

    return response.data;
};

export const updateBook = async (
    id: number,
    book: CreateBookRequest
): Promise<void> => {
    await api.put(`/books/${id}`, book);
};

export const deleteBook = async (
    id: number
): Promise<void> => {
    await api.delete(`/books/${id}`);
};

export const getBookStats = async (): Promise<BookStatsDto> => {
    const response = await api.get("/books/stats");

    return response.data;
};