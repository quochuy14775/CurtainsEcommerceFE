import api from "@/app/lib/axios";


export const authService = {
    login: async (email: string, password: string) => {
        const response = await api.post("/Auth/login", {
            email,
            password,
        });

        return response.data; // trả về object
    },
};