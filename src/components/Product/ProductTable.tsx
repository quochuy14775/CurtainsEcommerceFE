"use client";
import React from "react";
import { Product } from "@/types/product";
import { Pencil, Trash2 } from "lucide-react";

interface ProductTableProps {
    products: Product[];
    loading: boolean;
    totalRecords: number;
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onEdit: (product: Product) => void;
    onDelete: (id: number) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({
                                                       products,
                                                       loading,
                                                       totalRecords,
                                                       page,
                                                       pageSize,
                                                       onPageChange,
                                                       onEdit,
                                                       onDelete
                                                   }) => {

    const getStatusBadgeClass = (isActive: boolean) => {
        const base =
            "inline-flex items-center px-2 py-1 text-xs rounded-full font-medium ring-1 ring-inset ring-blue-light text-meta-2";

        return isActive
            ? `${base} bg-green-light-4`
            : `${base} bg-red-light-2`;
    };

    const getCustomSizeBadgeClass = (isCustom: boolean) => {
        const base =
            "inline-flex items-center px-2 py-1 text-xs rounded-full font-medium ring-1 ring-inset ring-blue-light text-meta-2";

        return isCustom
            ? `${base} bg-blue-light-4`
            : `${base} bg-gray-200`;
    };

    return (
        <div className="bg-white rounded-[10px] shadow-1 overflow-hidden">

            <div className="w-full overflow-x-auto">

                <table className="w-full border-collapse align-middle">

                    <thead className="bg-gray-2">
                    <tr>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Image
                        </th>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Product
                        </th>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Category
                        </th>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Base Price
                        </th>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Custom Size
                        </th>


                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Status
                        </th>

                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Created At
                        </th>

                        <th className="py-4 px-6 text-center text-sm font-medium w-40">
                            Actions
                        </th>

                    </tr>
                    </thead>

                    <tbody>

                    {products.length === 0 ? (
                        <tr>
                            <td colSpan={9} className="py-8 text-center text-gray-500">
                                No products found. Add your first product to get started.
                            </td>
                        </tr>
                    ) : (
                        products.map((product) => {





                            return (

                                <tr
                                    key={product.id}
                                    className="border-t border-gray-3 hover:bg-gray-1"
                                >

                                    {/* Image */}
                                    <td className="py-4 px-6">
                                        {product.thumbnail ? (
                                            <img
                                                src={product.thumbnail}
                                                className="w-14 h-14 object-cover rounded"
                                            />
                                        ) : (
                                            <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded text-xs text-gray-400">
                                                None
                                            </div>
                                        )}
                                    </td>

                                    {/* Product */}
                                    <td className="py-4 px-6 text-sm font-medium">
                                        {product.name}
                                    </td>

                                    {/* Category */}
                                    <td className="py-4 px-6 text-sm">
                                        {product.category?.name || "N/A"}
                                    </td>

                                    {/* Base price */}
                                    <td className="py-4 px-6 text-sm">
                                        ${product.basePrice.toLocaleString()}
                                    </td>

                                    {/* Custom size */}
                                    <td className="py-4 px-6 text-sm">
                                        <span className={getCustomSizeBadgeClass(product.isCustomSize)}>
                                            {product.isCustomSize ? "Custom" : "Fixed"}
                                        </span>
                                    </td>

                                    {/* Status */}
                                    <td className="py-4 px-6 text-sm">
                                        <span className={getStatusBadgeClass(product.isActive)}>
                                            {product.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    {/* Created */}
                                    <td className="py-4 px-6 text-sm">
                                        {new Date(product.createdAt).toLocaleDateString()}
                                    </td>

                                    {/* Actions */}
                                    <td className="py-4 px-6 text-center">
                                        <div className="flex justify-center gap-3">

                                            <button
                                                onClick={() => onEdit(product)}
                                                className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                                title="Edit product"
                                            >
                                                <Pencil size={18} color="gray"/>
                                            </button>

                                            <button
                                                onClick={() => onDelete(product.id)}
                                                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                                                title="Delete product"
                                            >
                                                <Trash2 size={18} color="red"/>
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            );
                        })
                    )}

                    </tbody>
                </table>

            </div>

        </div>
    );
};

export default ProductTable;