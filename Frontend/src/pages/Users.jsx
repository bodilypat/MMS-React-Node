/*
 * Medical Management System (MMS)
 * Users page component for managing and displaying user information.
 * src/pages/Users.jsx
 */
import React, { useEffect, useMemo, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load users.");
        }

        const data = await response.json();
        setUsers(Array.isArray(data) ? data : data.users ?? []);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load users.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchUsers();
    return () => controller.abort();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) =>
      [user.name, user.email, user.role, user.status]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [search, users]);

  const toggleStatus = (id) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === id
          ? { ...user, status: user.status === "Active" ? "Inactive" : "Active" }
          : user
      )
    );
  };

  return (
    <main className="users-page">
      <header className="users-header">
        <div>
          <h1>Users</h1>
          <p>Manage staff accounts and access status.</p>
        </div>
        <button type="button" className="add-user-button">
          Add User
        </button>
      </header>

      <section className="users-card" aria-label="User list">
        <div className="users-toolbar">
          <label htmlFor="user-search">Search users</label>
          <input
            id="user-search"
            type="search"
            placeholder="Search by name, email, role, or status"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="table-wrapper">
          {isLoading && (
            <p className="loading-state" role="status">Loading users...</p>
          )}

          {error && (
            <p className="error-state" role="alert">{error}</p>
          )}

          {!isLoading && !error && (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th><span className="visually-hidden">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`status status-${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="status-button"
                          onClick={() => toggleStatus(user.id)}
                          aria-label={`${user.status === "Active" ? "Deactivate" : "Activate"} ${user.name}`}
                        >
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <p className="empty-state" role="status">No users match your search.</p>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default Users;

