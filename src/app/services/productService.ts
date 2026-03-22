import api from "@/app/lib/axios";
import { buildODataQuery, ODataQueryOptions } from "@/types/odataQueryBuilder";
import {CreateProductRequest, Product} from "@/types/product";

export const productService = {
    getProducts: async (options?: ODataQueryOptions) => {
        const query = buildODataQuery(options);
        const url = query ? `/Product?${query}` : "/Product";
        const response = await api.get(url);
        return response.data;
    },

    createProduct: async (data: CreateProductRequest) => {
        const formData = new FormData();

        formData.append("Name", data.name);
        formData.append("Description", data.description ?? "");
        formData.append("BasePrice", String(data.basePrice));
        formData.append("IsCustomSize", String(data.isCustomSize));
        formData.append("IsActive", String(data.isActive));
        formData.append("CategoryId", String(data.categoryId));

        // 🔥 BẮT BUỘC vì BE require
        if (!data.thumbnail) {
            throw new Error("Thumbnail is required");
        }

        formData.append("Thumbnail", data.thumbnail);

        const response = await api.post("/Product", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });

        return response.data;
    },

    updateProduct: async (id: number, data: Partial<Product>) => {
        const response = await api.put(`/Product/${id}`, data);
        return response.data;
    },

    deleteProduct: async (id: number) => {
        const response = await api.put(`/Product/delete/${id}`);
        return response.data;
    },
};
