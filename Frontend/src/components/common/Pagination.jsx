/*
 * Application pagination component
 */
import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <nav className="pagination" aria-label="Pagination">
            <button
                type="button"
                onClick={handlePrevious}
                disabled={currentPage === 1}
                aria-label="Previous page"
            >
                &laquo;
            </button>
            <span>
                Page {currentPage} of {totalPages}
            </span>
            <button
                type="button"
                onClick={handleNext}
                disabled={currentPage === totalPages}
                aria-label="Next page"
            >
                &raquo;
            </button>
        </nav>
    );
};

export default Pagination;
