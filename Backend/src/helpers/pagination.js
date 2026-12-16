/*
    Shared pagination helpers.
    backend/src/helpers/pagination.js
 */

const getPagination = (page = 1, limit = 10) => {
  const parsedPage = Number(page);
  const parsedLimit = Number(limit);
  const currentPage = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const pageSize = Number.isSafeInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 10;

  return {
    page: currentPage,
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
  };
};

const getPagingData = (rows, totalItems, page, limit) => {
  const parsedPage = Number(page);
  const parsedLimit = Number(limit);
  const currentPage = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const pageSize = Number.isSafeInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 10;
  const parsedTotal = Number(totalItems);
  const total = Number.isFinite(parsedTotal) && parsedTotal > 0 ? parsedTotal : 0;
  const totalPages = Math.ceil(total / pageSize);

  return {
    data: rows,
    pagination: {
      page: currentPage,
      limit: pageSize,
      totalItems: total,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
};

export { getPagination, getPagingData };
