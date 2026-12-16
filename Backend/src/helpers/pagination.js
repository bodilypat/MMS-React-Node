/*
    Shared pagination helpers.
    backend/src/helpers/pagination.js
 */

const getPagination = (page = 1, limit = 10) => {
  const currentPage = Math.max(Number.parseInt(page, 10) || 1, 1);
  const pageSize = Math.max(Number.parseInt(limit, 10) || 10, 1);

  return {
    page: currentPage,
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
  };
};

const getPagingData = (rows, totalItems, page, limit) => {
  const total = Number(totalItems) || 0;
  const totalPages = limit > 0 ? Math.ceil(total / limit) : 0;

  return {
    data: rows,
    pagination: {
      page,
      limit,
      totalItems: total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

module.exports = { getPagination, getPagingData };