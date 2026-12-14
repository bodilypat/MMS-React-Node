/*
 * Application form validation component
 */
import React from 'react';

const FormValidation = ({ errors = {} }) => {
    return (
        <div className="form-validation">
            {Object.entries(errors).map(([field, error]) => (
                <p key={field} className="form-validation-error">
                    {error}
                </p>
            ))}
        </div>
    );
};

export default FormValidation;
