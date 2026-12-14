/*
 * Main application layout component
 */
import React from 'react';

const MainLayout = ({ children, className = '', ...props }) => {
    const layoutClassName = ['main-layout', className].filter(Boolean).join(' ');

    return (
        <main className={layoutClassName} {...props}>
            {children}
        </main>
    );
};

export default MainLayout;

