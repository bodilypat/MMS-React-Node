/*
 * Application footer
 */
import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer" aria-label="Application footer">
            <p>
                <small>
                    &copy; {currentYear} Medical Management System. All rights reserved.
                </small>
            </p>
        </footer>
    );
};

export default Footer;

