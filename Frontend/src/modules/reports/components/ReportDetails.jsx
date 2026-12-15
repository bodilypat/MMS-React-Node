/*
  ReportDetails component for displaying detailed information about a single report in the MMS application.
*/
import React from 'react';

const ReportDetails = ({ report }) => {
    if (!report) return <p role="status">No report details available.</p>;

    const formatValue = (value) => {
        if (value === null || value === undefined || value === '') return '—';
        return typeof value === 'object' ? JSON.stringify(value) : String(value);
    };

    const formatDate = (date) => {
        if (!date) return '—';

        const parsedDate = new Date(date);
        return Number.isNaN(parsedDate.getTime())
            ? formatValue(date)
            : parsedDate.toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
    };

    const joinValues = (values) => {
        if (!Array.isArray(values) || values.length === 0) return '—';
        return values.map(formatValue).join(', ');
    };

    const details = [
        ['Description', formatValue(report.description)],
        ['Date', formatDate(report.date)],
        ['Author', formatValue(report.author)],
        ['Category', formatValue(report.category)],
        ['Status', formatValue(report.status)],
        ['Priority', formatValue(report.priority)],
        ['Tags', joinValues(report.tags)],
        ['Comments', joinValues(report.comments)]
    ];

    return (
        <section aria-labelledby="report-details-title">
            <h2 id="report-details-title">{formatValue(report.title)}</h2>
            <dl>
                {details.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
};

export default ReportDetails;
