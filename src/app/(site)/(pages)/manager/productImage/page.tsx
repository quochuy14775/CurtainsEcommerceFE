import React from "react";

import { Metadata } from "next";
import ProductImage from "@/components/ProductImagePage";
export const metadata: Metadata = {
    title: "Shop Page | NextCommerce Nextjs E-commerce template",
    description: "This is Shop Page for NextCommerce Template",
    // other metadata
};

const ProductImagePage = () => {
    return (
        <main>
            <ProductImage />
        </main>
    );
};

export default ProductImagePage;
