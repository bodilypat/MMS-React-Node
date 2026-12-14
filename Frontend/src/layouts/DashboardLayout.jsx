/* 
 * Dashboard layout component
 */
import React from 'react';

const DashboardLayout = ({ children, className = '', ...props }) => {
    const layoutClassName = ['dashboard-layout', className].filter(Boolean).join(' ');

    return (
        <main className={layoutClassName} {...props}>
            {children}
        </main>
    );
};

export default DashboardLayout;

