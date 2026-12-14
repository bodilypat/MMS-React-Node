/*
 * Forgot Password page component
 */
import React, { useId, useState } from 'react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const emailId = useId();

    const handleChange = ({ target: { value } }) => {
        setEmail(value);
        if (isSubmitted) {
            setIsSubmitted(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!email.trim()) {
            return;
        }

        setIsSubmitted(true);
        // Password reset will be handled by the application API.
    };

    return (
        <main className="forgot-password-page">
            <form className="forgot-password-form" onSubmit={handleSubmit}>
                <h1>Forgot Password</h1>

                <label htmlFor={emailId}>Email</label>
                <input
                    id={emailId}
                    name="email"
                    type="email"
                    value={email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-describedby={isSubmitted ? `${emailId}-status` : undefined}
                    required
                />

                {isSubmitted && (
                    <p id={`${emailId}-status`} role="status">
                        Password reset request submitted for {email.trim()}.
                    </p>
                )}

                <button type="submit" disabled={!email.trim()}>
                    Reset Password
                </button>
            </form>
        </main>
    );
};

export default ForgotPassword;
