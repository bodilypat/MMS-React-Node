/*
  ReportForm component for handling report submissions in the MMS application.
*/
import React, { useState } from 'react';

const initialReportData = {
    title: '',
    description: '',
    date: '',
    author: '',
    file: null,
    category: '',
    status: 'draft',
    priority: 'medium',
    tags: '',
    comments: ''
};

const ReportForm = ({ onSubmit }) => {
    const [reportData, setReportData] = useState(initialReportData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;
        setReportData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!reportData.title.trim()) {
            setError('Please enter a report title.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        const submission = {
            ...reportData,
            title: reportData.title.trim(),
            description: reportData.description.trim(),
            author: reportData.author.trim(),
            tags: reportData.tags
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean),
            comments: reportData.comments
                .split('\n')
                .map((comment) => comment.trim())
                .filter(Boolean)
        };

        try {
            if (onSubmit) {
                await onSubmit(submission);
            } else {
                console.log(submission);
            }
            setReportData(initialReportData);
        } catch (submitError) {
            setError(submitError?.message || 'Unable to submit the report.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {error && <div role="alert">{error}</div>}

            <div>
                <label htmlFor="title">Title:</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    value={reportData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    name="description"
                    value={reportData.description}
                    onChange={handleChange}
                    rows="4"
                />
            </div>

            <div>
                <label htmlFor="date">Date:</label>
                <input
                    id="date"
                    type="date"
                    name="date"
                    value={reportData.date}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="author">Author:</label>
                <input
                    id="author"
                    type="text"
                    name="author"
                    value={reportData.author}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="file">File:</label>
                <input
                    id="file"
                    type="file"
                    name="file"
                    onChange={(event) => setReportData((current) => ({
                        ...current,
                        file: event.target.files?.[0] || null
                    }))}
                />
            </div>

            <div>
                <label htmlFor="category">Category:</label>
                <input
                    id="category"
                    type="text"
                    name="category"
                    value={reportData.category}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="status">Status:</label>
                <select id="status" name="status" value={reportData.status} onChange={handleChange}>
                    <option value="draft">Draft</option>
                    <option value="submitted">Submitted</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>

            <div>
                <label htmlFor="priority">Priority:</label>
                <select id="priority" name="priority" value={reportData.priority} onChange={handleChange}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                </select>
            </div>

            <div>
                <label htmlFor="tags">Tags (comma separated):</label>
                <input
                    id="tags"
                    type="text"
                    name="tags"
                    value={reportData.tags}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="comments">Comments:</label>
                <textarea
                    id="comments"
                    name="comments"
                    value={reportData.comments}
                    onChange={handleChange}
                    rows="4"
                />
            </div>

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </button>
        </form>
    );
};

export default ReportForm;