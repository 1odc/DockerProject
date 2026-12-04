export type BookGenre =
    | "Fiction"
    | "Classics"
    | "Dystopia"
    | "Poetry"
    | "Fantasy";

export interface BookDto {
    id: number;
    title: string;
    authorFullName: string;
    genre: BookGenre;
    publishedYear: number;
    authorAgeAtPublication: number;
    createdAt: string;
}

export interface CreateAuthorRequest {
    firstName: string;
    lastName: string;
    birthYear: number;
}

export interface CreateBookRequest {
    title: string;
    genre: BookGenre;
    publishedYear: number;
    author: CreateAuthorRequest;
}

export interface BookStatsDto {
    totalBooks: number;
    averagePublishedYear: number;
}

export interface PagedResult<T> {
    items: T[];
    pageNumber: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export interface BookQueryParams {
    page?: number;
    size?: number;
    genre?: BookGenre;
    author?: string;
    search?: string;
    minYear?: number;
    maxYear?: number;
    sortBy?: "title" | "year" | "author" | "date";
    sortOrder?: "asc" | "desc";
}