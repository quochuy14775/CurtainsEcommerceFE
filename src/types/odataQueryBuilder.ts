export interface ODataQueryOptions {
    page?: number;
    pageSize?: number;
    search?: string;
    orderBy?: string;
    orderDirection?: "asc" | "desc";
}

export const buildODataQuery = (options?: ODataQueryOptions) => {
    if (!options) return "";

    const {
        page = 1,
        pageSize = 10,
        search,
        orderBy = "createdAt",
        orderDirection = "desc"
    } = options;

    const query: string[] = [];

    query.push("$count=true");
    query.push(`$top=${pageSize}`);
    query.push(`$skip=${(page - 1) * pageSize}`);
    query.push(`$orderby=${orderBy} ${orderDirection}`);

    if (search) {
        query.push(
            `$filter=contains(tolower(name),'${search.toLowerCase()}') or contains(tolower(email),'${search.toLowerCase()}')`
        );
    }

    return query.join("&");
};
