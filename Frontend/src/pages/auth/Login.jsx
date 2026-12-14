/*
 * Login page component
 */
import React, { useState } from 'react';

const Login = () => {
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = ({ target: { name, value } }) => {
        setCredentials((previous) => ({ ...previous, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!credentials.email.trim() || !credentials.password) {
            setError('Please enter both your email and password.');
            return;
        }

        setIsSubmitting(true);

        try {
            // Authentication will be handled by the application API.
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="login-page">
            <form className="login-form" onSubmit={handleSubmit} noValidate>
                <h1>Sign in</h1>

                {error && (
                    <p className="login-error" role="alert">
                        {error}
                    </p>
                )}

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={credentials.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-describedby={error ? 'login-error' : undefined}
                    disabled={isSubmitting}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    value={credentials.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    aria-describedby={error ? 'login-error' : undefined}
                    disabled={isSubmitting}
                    required
                />

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in…' : 'Sign in'}
                </button>
            </form>
        </main>
    );
};

export default Login;


