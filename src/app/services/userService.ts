import api from "@/app/lib/axios";
import { buildODataQuery, ODataQueryOptions } from "@/types/odataQueryBuilder";
import { User } from "@/types/user";

export const userService = {
    getUsers: async (options?: ODataQueryOptions) => {
        const query = buildODataQuery(options);
        const url = query ? `/User?${query}` : "/User";
        const response = await api.get(url);
        return response.data;
    },

    createUser: async (data: Omit<User, "id" | "createdAt">) => {
        const response = await api.post("/User", data);
        return response.data;
    },

    updateUser: async (id: number, data: Partial<User>) => {
        const response = await api.put(`/User/${id}`, data);
        return response.data;
    },

    deleteUser: async (id: number) => {
        const response = await api.put(`/User/delete/${id}`);
        return response.data;
    },
};
