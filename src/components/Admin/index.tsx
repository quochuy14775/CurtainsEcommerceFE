"use client";
import React, { useState, useEffect } from "react";
import { User } from "@/types/user";
import { userService } from "@/app/services/userService";
import Breadcrumb from "../Common/Breadcrumb";
import AdminStats from "./AdminStats";
import UserTable from "./UserTable";
import UserForm from "./UserForm";
import toast from "react-hot-toast";
import DeleteDialog from "@/common/DeleteDialog";
import {handleApiError} from "@/app/ultis/handleApiError";

const Admin = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteUserId, setDeleteUserId] = useState<number | null>(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    // Fetch users from API
    const fetchUsers = async () => {
        setLoading(true);
        try {
            // Use the project's ODataQueryOptions keys (page, pageSize, search)
            const response = await userService.getUsers({
                page,
                pageSize,
                // don't force server-side search here; component already filters client-side
            });
            setUsers(response.value || response);
            setTotalRecords(response["@odata.count"] || response.length || response.value?.length || 0);
        } catch (error) {
            console.error("Error fetching users:", error);
            toast.error("Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [page]);

    const handleAddNew = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const handleEdit = (user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        try {
            await userService.deleteUser(id);
            toast.success("User deleted successfully!");
            await fetchUsers();
        } catch (error) {
            handleApiError(error);

        }
    };
    const confirmDelete = async () => {
        if (!deleteUserId) return;

        try {
            await userService.deleteUser(deleteUserId);
            toast.success("User deleted successfully!");
            await fetchUsers();
        } catch (error) {
            toast.error("Failed to delete user");
        } finally {
            setIsDeleteOpen(false);
            setDeleteUserId(null);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSaveUser = async (userData: User) => {
        try {
            if (userData.id) {
                await userService.updateUser(userData.id, userData);
                toast.success("User updated successfully!");
            } else {
                await userService.createUser(userData);
                toast.success("User added successfully!");
            }

            await fetchUsers();
            handleCloseModal();

        } catch (error) {
            throw error;   // 🔥 QUAN TRỌNG
        }
    };

    // Filter users based on search term (search by name or email)
    const filteredUsers = users.filter((user) =>
        user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <section>
                <Breadcrumb title={"Admin Dashboard"} pages={["Admin"]} />
            </section>

            <section className="overflow-hidden py-20 bg-gray-2">
                <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 xl:px-0">

                    {/* Dashboard Title and Add Button */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="font-bold text-dark text-3xl mb-2">
                                User Management
                            </h1>
                            <p className="text-gray-600">
                                Manage system users, roles and permissions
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
                            Add New User
                        </button>
                    </div>

                    {/* Statistics */}
                    <AdminStats users={users} />

                    {/* Search */}
                    <div className="bg-white rounded-lg shadow-1 p-6 mb-6">
                        <div className="relative">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search users by name or email..."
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

                    {/* Users Table */}
                    <UserTable
                        users={filteredUsers}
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

                    {/* User Form Modal */}
                    {isModalOpen && (
                        <UserForm
                            user={editingUser}
                            onClose={handleCloseModal}
                            onSave={handleSaveUser}
                        />
                    )}
                </div>
            </section>
        </>
    );
};

export default Admin;
