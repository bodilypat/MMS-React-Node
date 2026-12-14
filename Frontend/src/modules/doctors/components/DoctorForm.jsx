/* 
    DoctorForm.jsx
    src/modules/doctors/DoctorForm.jsx
    Form component for managing doctor information.
*/
import React, { useEffect, useState } from 'react';

const EMPTY_FORM = {
    name: '',
    specialty: '',
    email: '',
    phone: '',
};

const DoctorForm = ({ onSubmit, initialData = {} }) => {
    const [formData, setFormData] = useState({ ...EMPTY_FORM, ...initialData });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setFormData({ ...EMPTY_FORM, ...initialData });
        setErrors({});
    }, [initialData]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
        if (errors[name]) {
            setErrors((previous) => ({ ...previous, [name]: undefined }));
        }
    };

    const validate = () => {
        const nextErrors = {};

        if (!formData.name.trim()) nextErrors.name = 'Name is required.';
        if (!formData.specialty.trim()) nextErrors.specialty = 'Specialty is required.';
        if (!formData.email.trim()) {
            nextErrors.email = 'Email is required.';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
            nextErrors.email = 'Enter a valid email address.';
        }
        if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required.';

        return nextErrors;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validate();

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        onSubmit({
            name: formData.name.trim(),
            specialty: formData.specialty.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
        });
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div>
                <label htmlFor="doctor-name">Name:</label>
                <input
                    id="doctor-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'doctor-name-error' : undefined}
                />
                {errors.name && <span id="doctor-name-error">{errors.name}</span>}
            </div>
            <div>
                <label htmlFor="doctor-specialty">Specialty:</label>
                <input
                    id="doctor-specialty"
                    type="text"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.specialty)}
                    aria-describedby={errors.specialty ? 'doctor-specialty-error' : undefined}
                />
                {errors.specialty && <span id="doctor-specialty-error">{errors.specialty}</span>}
            </div>
            <div>
                <label htmlFor="doctor-email">Email:</label>
                <input
                    id="doctor-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'doctor-email-error' : undefined}
                />
                {errors.email && <span id="doctor-email-error">{errors.email}</span>}
            </div>
            <div>
                <label htmlFor="doctor-phone">Phone:</label>
                <input
                    id="doctor-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'doctor-phone-error' : undefined}
                />
                {errors.phone && <span id="doctor-phone-error">{errors.phone}</span>}
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default DoctorForm;
