/*
 * Register page component
 */
import React, { useState } from 'react';

const initialFormData = {
    name: '',
    email: '',
    password: ''
};

const Register = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [error, setError] = useState('');

    const handleChange = ({ target: { name, value } }) => {
        setFormData((previous) => ({ ...previous, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = formData.name.trim();
        const email = formData.email.trim();

        if (!name || !email || !formData.password) {
            setError('Please complete all fields.');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }

        setError('');
        // Registration will be handled by the application API.
    };

    const isSubmitDisabled = !formData.name.trim()
        || !formData.email.trim()
        || !formData.password;

    return (
        <main className="register-page">
            <form className="register-form" onSubmit={handleSubmit} noValidate>
                <h1>Create an account</h1>

                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(error && !formData.name.trim())}
                />

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(error && !formData.email.trim())}
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    aria-describedby="password-help"
                    aria-invalid={Boolean(error && formData.password.length < 8)}
                />
                <small id="password-help">Use at least 8 characters.</small>

                {error && (
                    <p className="register-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={isSubmitDisabled}>Create account</button>
            </form>
        </main>
    );
};

export default Register;
