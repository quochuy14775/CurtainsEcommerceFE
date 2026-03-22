import React from "react";

import { Metadata } from "next";
import Product from "@/components/Product";
export const metadata: Metadata = {
    title: "Product Management | NextCommerce",
    // other metadata
};

const AdminPage = () => {
    return (
        <>
            <Product />
        </>
    );
};

export default AdminPage;
