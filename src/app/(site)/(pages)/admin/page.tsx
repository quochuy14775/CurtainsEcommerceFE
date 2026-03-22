import React from "react";

import { Metadata } from "next";
import Admin from "@/components/Admin";
export const metadata: Metadata = {
    title: "Account Management | NextCommerce",
    // other metadata
};

const AdminPage = () => {
    return (
        <>
            <Admin />
        </>
    );
};

export default AdminPage;
