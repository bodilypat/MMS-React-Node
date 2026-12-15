/*
  ReportTable component for displaying a list of reports in the MMS application.
*/
import React from 'react';

const ReportTable = ({ reports = [] }) => {
    const formatDate = (date) => {
        if (!date) return '—';

        const parsedDate = new Date(date);
        return Number.isNaN(parsedDate.getTime())
            ? date
            : parsedDate.toLocaleDateString();
    };

    const joinValues = (values) =>
        Array.isArray(values) && values.length ? values.join(', ') : '—';

    return (
        <table>
            <thead>
                <tr>
                    <th scope="col">Title</th>
                    <th scope="col">Description</th>
                    <th scope="col">Date</th>
                    <th scope="col">Author</th>
                    <th scope="col">Category</th>
                    <th scope="col">Status</th>
                    <th scope="col">Priority</th>
                    <th scope="col">Tags</th>
                    <th scope="col">Comments</th>
                </tr>
            </thead>
            <tbody>
                {reports.length ? (
                    reports.map((report, index) => (
                        <tr key={report.id ?? index}>
                            <td>{report.title || '—'}</td>
                            <td>{report.description || '—'}</td>
                            <td>{formatDate(report.date)}</td>
                            <td>{report.author || '—'}</td>
                            <td>{report.category || '—'}</td>
                            <td>{report.status || '—'}</td>
                            <td>{report.priority || '—'}</td>
                            <td>{joinValues(report.tags)}</td>
                            <td>{joinValues(report.comments)}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="9">No reports found.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default ReportTable;