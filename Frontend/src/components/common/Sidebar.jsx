/*
 * Application sidebar
 */
import React from 'react';

const Sidebar = () => {
    const navigationItems = [
        { label: 'Dashboard', section: 'dashboard' },
        { label: 'Patients', section: 'patients' },
        { label: 'Doctors', section: 'doctors' },
        { label: 'Appointments', section: 'appointments' },
        { label: 'Pharmacy', section: 'pharmacy' },
        { label: 'Billing', section: 'billing' },
        { label: 'Laboratory', section: 'laboratory' },
        { label: 'Notifications', section: 'notifications' },
        { label: 'Reports', section: 'reports' },
        { label: 'Settings', section: 'settings' },
    ];

    return (
        <aside aria-label="Application sidebar">
            <nav aria-label="Primary navigation">
                <ul>
                    {navigationItems.map(({ label, section }) => (
                        <li key={section}>
                            <a href={`#${section}`}>{label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
