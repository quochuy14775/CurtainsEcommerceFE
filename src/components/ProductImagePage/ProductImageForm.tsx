"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { productImageService, UploadedImage } from "@/app/services/productImageService";

interface Props {
    productId: number;
    onClose: () => void;
    onSave: (files: File[]) => void; // 🔥 đổi sang File[]
    loading: boolean; // 🔥 thêm
}

const ProductImageForm: React.FC<Props> = ({ onClose, onSave }) => {
    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    // ===================== SELECT FILE =====================
    const handleSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        const validFiles = selectedFiles.filter(f => f.type.startsWith("image/"));

        if (validFiles.length !== selectedFiles.length) {
            toast.error("Some files are not images");
        }

        setFiles(validFiles);
        setPreviews(validFiles.map(f => URL.createObjectURL(f)));
    };

    // ===================== REMOVE PREVIEW =====================
    const handleRemovePreview = (index: number) => {
        const newFiles = files.filter((_, i) => i !== index);
        const newPreviews = previews.filter((_, i) => i !== index);
        setFiles(newFiles);
        setPreviews(newPreviews);
    };

    // ===================== SUBMIT =====================
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (files.length === 0) {
            toast.error("Please select images");
            return;
        }

        onSave(files); // 🔥 chỉ gọi
    };

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b">
                    <h2 className="text-xl font-semibold">Upload Product Images</h2>
                    <button onClick={onClose}>✕</button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">

                    {/* Upload */}
                    <label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 hover:border-blue">
                        <input type="file" multiple hidden onChange={handleSelectFile} />
                        <span className="text-gray-600">Click to upload multiple images</span>
                    </label>

                    {/* Preview */}
                    {previews.length > 0 && (
                        <div className="grid grid-cols-4 gap-3">
                            {previews.map((src, index) => (
                                <div key={index} className="relative border rounded-lg overflow-hidden">
                                    <img src={src} className="w-full h-28 object-cover" />
                                    <button
                                        type="button"
                                        className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded"
                                        onClick={() => handleRemovePreview(index)}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex justify-end gap-4 pt-4 border-t">
                        <button type="button" onClick={onClose} className="px-5 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2 rounded bg-blue text-white flex items-center gap-2 disabled:opacity-50"
                        >
                            {loading && (
                                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            )}
                            {loading ? "Uploading..." : "Upload"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductImageForm;