import api from "@/app/lib/axios";

export interface UploadedImage {
    imageUrl: string;
    publicId: string;
    displayOrder: number;
}

export const productImageService = {
    /**
     * Upload multiple images
     */
    uploadMultiple: async (files: File[]): Promise<UploadedImage[]> => {
        if (!files || files.length === 0) {
            throw new Error("No files selected");
        }

        const formData = new FormData();

        files.forEach(file => {
            formData.append("Files", file); // 🔥 phải match với BE
        });

        try {
            const response = await api.post<UploadedImage[]>(
                "/ProductImage/upload",
                formData,
                {
                    headers: {
                        // ⚠️ để axios tự set boundary
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            return response.data;
        } catch (error: any) {
            console.error("Upload error:", error?.response?.data || error);
            throw error;
        }
    },

    /**
     * Delete image by id
     */
    deleteImage: async (id: number) => {
        const response = await api.delete(`/ProductImage/${id}`);
        return response.data;
    },

    /**
     * Get image by id (optional)
     */
    getImage: async (id: number) => {
        const response = await api.get<UploadedImage>(`/ProductImage/${id}`);
        return response.data;
    },
};