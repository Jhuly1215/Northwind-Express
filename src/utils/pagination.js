// Pagination utility
function getPagination(query) {
    const page = Math.max(parseInt(query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
    const offset = (page - 1) * limit;
    return { page, limit, offset };
}

function buildPaginationMeta(total, page, limit) {
    const totalPages = Math.ceil(total / limit);
    return { total, page, limit, totalPages };
}

module.exports = { getPagination, buildPaginationMeta };
