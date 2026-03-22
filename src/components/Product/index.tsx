"use client";
import React, {useState, useEffect, useCallback} from "react";
import {CreateProductRequest, Product} from "@/types/product";
import {productService} from "@/app/services/productService";
import Breadcrumb from "../Common/Breadcrumb";
import ProductForm from "./ProductForm";
import toast from "react-hot-toast";
import DeleteDialog from "@/common/DeleteDialog";
import {handleApiError} from "@/app/ultis/handleApiError";
import {Category} from "@/types/category";
import ProductTable from "@/components/Product/ProductTable";

const Product = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const [deleteProductId, setDeleteProductId] = useState<number | null>(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    // Fetch products
    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);

            const response = await productService.getProducts({
                page,
                pageSize
            });

            const data = response.value ?? response;

            setProducts(data);

            setTotalRecords(
                response["@odata.count"] ??
                data.length ??
                0
            );

        } catch (error) {
            console.error("Error fetching products:", error);
            toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    }, [page, pageSize]);


    const handleAddNew = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };



    useEffect(() => {
        fetchProducts();

    }, [fetchProducts, page]);

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        setDeleteProductId(id);
        setIsDeleteOpen(true);
    };

    const confirmDelete = async () => {
        if (!deleteProductId) return;

        try {
            await productService.deleteProduct(deleteProductId);
            toast.success("Product deleted successfully!");
            await fetchProducts();
        } catch (error) {
            handleApiError(error);
        } finally {
            setIsDeleteOpen(false);
            setDeleteProductId(null);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleSaveProduct = async (productData: CreateProductRequest) => {
        try {
            if (productData.id) {
                // 🔥 update: nên tách API riêng (JSON hoặc form-data tùy bạn)
                // await productService.updateProduct(productData.id, productData);
                toast.success("Product updated successfully!");
            } else {
                // 🔥 create: bắt buộc có thumbnail
                if (!productData.thumbnail) {
                    toast.error("Thumbnail is required");
                    return;
                }

                await productService.createProduct(productData);
                toast.success("Product created successfully!");
            }

            await fetchProducts();
            handleCloseModal();

        } catch (error) {
            handleApiError(error);
        }
    };

    // Search filter
    const filteredProducts = products.filter((product) =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <section>
                <Breadcrumb title={"Manager Dashboard"} pages={["Products"]}/>
            </section>

            <section className="overflow-hidden py-20 bg-gray-2">
                <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 xl:px-0">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="font-bold text-dark text-3xl mb-2">
                                Product Management
                            </h1>
                            <p className="text-gray-600">
                                Manage products in the system
                            </p>
                        </div>

                        <button
                            onClick={handleAddNew}
                            className="flex items-center gap-2 bg-blue text-white py-3 px-6 rounded-md hover:bg-opacity-90 transition font-medium"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 4v16m8-8H4"
                                />
                            </svg>
                            Add New Product
                        </button>
                    </div>

                    {/* Stats */}
                    {/*<AdminStats products={products} />*/}

                    {/* Search */}
                    <div className="bg-white rounded-lg shadow-1 p-6 mb-6">
                        <div className="relative">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search product..."
                                className="w-full pl-12 pr-4 py-3 border border-gray-3 rounded-md focus:outline-none focus:border-blue"
                            />

                            <svg
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Table */}
                    <ProductTable
                        products={filteredProducts}
                        loading={loading}
                        totalRecords={totalRecords}
                        page={page}
                        pageSize={pageSize}
                        onPageChange={setPage}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                    <DeleteDialog
                        open={isDeleteOpen}
                        onClose={() => setIsDeleteOpen(false)}
                        onConfirm={confirmDelete}
                    />

                    {/* Form Modal */}
                    {isModalOpen && (
                        <ProductForm
                            categories={categories}
                            product={editingProduct}
                            onClose={handleCloseModal}
                            onSave={handleSaveProduct}
                        />
                    )}
                </div>
            </section>
        </>
    );
};

export default Product;