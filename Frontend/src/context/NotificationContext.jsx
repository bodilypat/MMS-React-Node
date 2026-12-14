/*
 * src/context/NotificationContext.jsx
 * Custom context for managing notification state in the MMS application.
 */
import React, { createContext, useCallback, useMemo, useState } from 'react';

export const NotificationContext = createContext({
    notifications: [],
    addNotification: () => {},
    removeNotification: () => {},
    clearNotifications: () => {},
});

let notificationId = 0;

// NotificationProvider Component
export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const addNotification = useCallback((notification) => {
        const nextNotification = {
            id: notification.id ?? ++notificationId,
            ...notification,
        };

        setNotifications((prevNotifications) => [
            ...prevNotifications,
            nextNotification,
        ]);

        return nextNotification.id;
    }, []);

    const removeNotification = useCallback((id) => {
        setNotifications((prevNotifications) =>
            prevNotifications.filter((notification) => notification.id !== id)
        );
    }, []);

    const clearNotifications = useCallback(() => {
        setNotifications([]);
    }, []);

    const value = useMemo(() => ({
        notifications,
        addNotification,
        removeNotification,
        clearNotifications,
    }), [notifications, addNotification, removeNotification, clearNotifications]);

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};


