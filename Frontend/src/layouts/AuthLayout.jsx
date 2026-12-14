/* 
 * Authentication layout component
 */
import React from 'react';
const AuthLayout = ({ children, className = '', ...props }) => {
    const layoutClassName = ['auth-layout', className].filter(Boolean).join(' ');

    return (
        <main className={layoutClassName} {...props}>
            {children}
        </main>
    );
};

export default AuthLayout;

