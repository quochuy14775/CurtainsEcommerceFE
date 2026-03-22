import api from "@/app/lib/axios";
import { buildODataQuery, ODataQueryOptions } from "@/types/odataQueryBuilder";
import { Category } from "@/types/category";
import {CategoryDropdownDto, PagedResult} from "@/types/pageResult";

export const categoryService = {
    getCategories: async (options?: ODataQueryOptions) => {
        const query = buildODataQuery(options);
        const url = query ? `/Category?${query}` : "/User";
        const response = await api.get(url);
        return response.data;
    },

    getCategoryDropdown: async (params: {
        search?: string;
        page?: number;
        pageSize?: number;
    }) => {
        const res = await api.get("/Category/dropdown", {
            params: {
                Page: params.page,
                PageSize: params.pageSize,
                Search: params.search,
            }
        });

        return res.data;
    },

    createCategory: async (data: Omit<Category, "id" | "createdAt">) => {
        const response = await api.post("/Category", data);
        return response.data;
    },

    updateCategory: async (id: number, data: Partial<Category>) => {
        const response = await api.put(`/User/${id}`, data);
        return response.data;
    },

    deleteCategory: async (id: number) => {
        const response = await api.put(`/User/delete/${id}`);
        return response.data;
    },
};
