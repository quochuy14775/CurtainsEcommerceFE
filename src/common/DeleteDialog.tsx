"use client";
import React from "react";
import { X } from "lucide-react";


interface DeleteDialogProps {
    open: boolean;
    title?: string;
    message?: string;
    onClose: () => void;
    onConfirm: () => void;
    loading?: boolean;
}

const DeleteDialog: React.FC<DeleteDialogProps> = ({
                                                       open,
                                                       title = "Delete Confirmation",
                                                       message = "Are you sure you want to delete this item?",
                                                       onClose,
                                                       onConfirm,
                                                       loading = false,
                                                   }) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 animate-in fade-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b">

                    <h3 className="text-lg font-semibold text-gray-800">
                        {title}
                    </h3>

                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-xl font-bold transition"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Body */}
                <div className="px-6 py-5 text-gray-600">
                    {message}
                </div>

                {/* Footer */}
                <div className="flex justify-end px-6 py-4 border-t">

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="px-5 py-2 rounded-lg bg-red-light-2 hover:bg-blue-light text-meta-2 hover:text-gray-2 font-medium transition"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>

                </div>
            </div>
        </div>
    );
};

export default DeleteDialog;