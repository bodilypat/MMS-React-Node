/*
 * Custom hook for managing pagination state in the MMS application.
 */
import { useState } from "react";

export const usePagination = (initialPage = 1, totalPages = Infinity) => {
    const normalizePage = (page) => {
        const parsedPage = Number(page);

        if (!Number.isFinite(parsedPage)) {
            return 1;
        }

        const pageNumber = Math.floor(parsedPage);
        const normalizedTotalPages = Number.isFinite(totalPages)
            ? Math.max(Math.floor(totalPages), 1)
            : Infinity;

        return Math.min(Math.max(pageNumber, 1), normalizedTotalPages);
    };

    const [currentPage, setCurrentPage] = useState(() => normalizePage(initialPage));

    const goToPage = (page) => {
        setCurrentPage(normalizePage(page));
    };

    const nextPage = () => {
        setCurrentPage((prevPage) => normalizePage(prevPage + 1));
    };

    const prevPage = () => {
        setCurrentPage((prevPage) => normalizePage(prevPage - 1));
    };

    const resetPage = () => {
        setCurrentPage(normalizePage(initialPage));
    };

    return {
        currentPage,
        goToPage,
        nextPage,
        prevPage,
        resetPage,
    };
};

export default usePagination;

