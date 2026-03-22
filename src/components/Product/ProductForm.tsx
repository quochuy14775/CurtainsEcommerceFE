"use client";
import React, {useState, useEffect} from "react";
import {CreateProductRequest, Product} from "@/types/product";
import {Category} from "@/types/category";
import toast from "react-hot-toast";
import CustomDropdown from "@/common/CustomDropdown";
import {FormField} from "@/common/FormField";
import {InputField} from "@/common/InputField";
import {handleApiError} from "@/app/ultis/handleApiError";
import CustomDropdownSearch from "@/common/CustomDropdownSearch";
import {categoryService} from "@/app/services/categoryService";
import {CustomSizeOptions, StatusOptions} from "@/common/Icon";

interface ProductFormProps {
    product?: Product | null;
    categories: Category[];
    onClose: () => void;
    onSave: (product: CreateProductRequest) => void; // 🔥 đổi type
}

const ProductForm: React.FC<ProductFormProps> = ({
                                                     product,
                                                     categories,
                                                     onClose,
                                                     onSave
                                                 }) => {

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        basePrice: 0,
        categoryId: 0,
        isCustomSize: true,
        isActive: true
    });
    const [categoryOptions, setCategoryOptions] = useState<
        { label: string; value: number }[]
    >([]);
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loadingCategory, setLoadingCategory] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                description: product.description || "",
                basePrice: product.basePrice,
                categoryId: product.categoryId,
                isCustomSize: product.isCustomSize,
                isActive: product.isActive
            });


            setPreview(product.thumbnail || null);
        }
    }, [product]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setThumbnail(file);
        setPreview(URL.createObjectURL(file));
    };
    const fetchCategories = async (search = "") => {
        try {
            setLoadingCategory(true);

            const {items} = await categoryService.getCategoryDropdown({
                search,
                page: 1,
                pageSize: 20
            });

            const mapped = items.map(c => ({
                label: c.name,
                value: c.id
            }));

            setCategoryOptions(mapped);

        } catch (error) {
            toast.error("Failed to load categories");

        } finally {
            setLoadingCategory(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {

        const {name, value} = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "basePrice" ? Number(value) : value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        let fieldErrors: Record<string, string> = {};

        const productData: CreateProductRequest = {
            id: product?.id,
            name: formData.name,
            description: formData.description,
            basePrice: formData.basePrice,
            categoryId: formData.categoryId,
            isCustomSize: formData.isCustomSize,
            isActive: formData.isActive,
            thumbnail
        };

        try {

            await onSave(productData);

        } catch (error) {

            const apiErrors = handleApiError(error);

            if (apiErrors) fieldErrors = {...apiErrors};

        }

        if (!formData.name) fieldErrors.name = "Product name is required";

        if (formData.basePrice <= 0)
            fieldErrors.basePrice = "Price must be greater than 0";

        if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
            return;
        }
    };

    const formatNumber = (value: number) =>
        value.toLocaleString("en-US");

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b">
                    <h2 className="text-xl font-semibold">
                        {product ? "Edit Product" : "Add Product"}
                    </h2>

                    <button onClick={onClose}>
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Name */}
                        <FormField label="Product Name">
                            <InputField
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Modern Curtain"
                                error={errors.name}
                            />
                        </FormField>

                        {/* Price */}
                        <FormField label="Base Price">
                            <InputField
                                type="text"
                                name="basePrice"
                                value={formatNumber(formData.basePrice)}
                                onChange={(e) => {
                                    const raw = e.target.value.replace(/\D/g, "");

                                    setFormData((prev) => ({
                                        ...prev,
                                        basePrice: Number(raw)
                                    }));
                                }}
                                placeholder="100"
                                inputMode="numeric"
                                error={errors.basePrice}
                            />
                        </FormField>

                        {/* Category */}
                        <FormField label="Category">

                            <CustomDropdownSearch
                                value={formData.categoryId}
                                options={categoryOptions}
                                loading={loadingCategory} // ✅ ok rồi
                                onSearch={fetchCategories}
                                onChange={(val) =>
                                    setFormData(prev => ({
                                        ...prev,
                                        categoryId: val
                                    }))
                                }
                            />

                        </FormField>

                        {/* Custom Size */}
                        <FormField label="Custom Size">

                            <CustomDropdown<boolean>
                                value={formData.isCustomSize}
                                onChange={(val) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        isCustomSize: val
                                    }))
                                }
                                options={CustomSizeOptions}
                            />

                        </FormField>

                        {/* Status */}
                        <FormField label="Status">

                            <CustomDropdown<boolean>
                                value={formData.isActive}
                                onChange={(val) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        isActive: val
                                    }))
                                }
                                options={StatusOptions}
                            />

                        </FormField>
                        <FormField label="Thumbnail">

                            {/* 🔥 hidden input */}
                            <input
                                id="thumbnailInput"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />

                            {/* 🔥 click để upload */}
                            <div
                                onClick={() => document.getElementById("thumbnailInput")?.click()}
                                className="w-32 h-32 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-100 transition"
                            >
                                {preview ? (
                                    <img
                                        src={preview}
                                        alt="preview"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                ) : (
                                    <span className="text-sm text-gray-500">
                Click to upload
            </span>
                                )}
                            </div>

                            {/* 🔥 error */}
                            {errors.thumbnail && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.thumbnail}
                                </p>
                            )}

                        </FormField>

                        {/* Description */}
                        <FormField label="Description" colSpan="md:col-span-2">

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3"
                                    rows={4}
                                    placeholder="Product description..."
                                />

                        </FormField>

                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-4 pt-6 border-t">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-lg bg-gray-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg bg-blue text-white"
                        >
                            {product ? "Update Product" : "Create Product"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default ProductForm;