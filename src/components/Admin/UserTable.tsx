"use client";
import React from "react";
import {User, UserRole,  UserRoleLabel} from "@/types/user";
import {Pencil, Trash2} from "lucide-react";

interface UserTableProps {
    users: User[];
    loading: boolean;
    totalRecords: number;
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onEdit: (user: User) => void;
    onDelete: (id: number) => void;
}

const UserTable: React.FC<UserTableProps> = ({
                                                 users,
                                                 loading,
                                                 totalRecords,
                                                 page,
                                                 pageSize,
                                                 onPageChange,
                                                 onEdit,
                                                 onDelete
                                             }) => {

    const handleEdit = (user: User) => {
        onEdit(user);
    };

    const handleDelete = (id: number) => {
        onDelete(id);
    };

    const getRoleBadgeClass = (role: UserRole) => {
        const base =
            "inline-flex items-center px-2 py-1 text-xs rounded-full font-medium ring-1 ring-inset ring-blue-light text-meta-2";

        switch (role) {
            case UserRole.ADMIN:
                return `${base} bg-red-light-3`;
            case UserRole.MANAGER:
                return `${base} bg-blue-light-4`;
            default:
                return `${base} bg-green-light-4`;
        }
    };

    const getStatusBadgeClass = (isActive: boolean) => {
        const base =
            "inline-flex items-center px-2 py-1 text-xs rounded-full font-medium ring-1 ring-inset ring-blue-light text-meta-2";

        return isActive
            ? `${base} bg-green-light-4`
            : `${base} bg-red-light-2`;
    };


    return (
        <div className="bg-white rounded-[10px] shadow-1 overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse align-middle">
                    <thead className="bg-gray-2">
                    <tr>
                        <th className="py-4 px-6 text-left text-sm font-medium">Name</th>
                        <th className="py-4 px-6 text-left text-sm font-medium">Email</th>
                        <th className="py-4 px-6 text-left text-sm font-medium">Role</th>
                        <th className="py-4 px-6 text-left text-sm font-medium">Status</th>
                        <th className="py-4 px-6 text-left text-sm font-medium">
                            Created At
                        </th>
                        <th className="py-4 px-6 text-center text-sm font-medium w-40">
                            Actions
                        </th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.length === 0 ? (
                        <tr>
                            <td colSpan={7} className="py-8 text-center text-gray-500">
                                No users found. Add your first user to get started.
                            </td>
                        </tr>
                    ) : (
                        users.map((user) => (

                            <tr
                                key={user.id}
                                className="border-t border-gray-3 hover:bg-gray-1"
                            >

                                {/* Name */}
                                <td className="py-4 px-6 text-sm">{user.fullName}</td>

                                {/* Email */}
                                <td className="py-4 px-6 text-sm">{user.email}</td>

                                {/* Role */}
                                <td className="py-4 px-6 text-sm">
    <span className={getRoleBadgeClass(user.role)}>
        {user.role}
    </span>
                                </td>


                                {/* Status */}
                                <td className="py-4 px-6 text-sm">
                                    <span className={getStatusBadgeClass(user.isActive)}>
                                        {user.isActive ? "Active" : "Inactive"}
                                    </span>
                                </td>


                                {/* Created At */}
                                <td className="py-4 px-6 text-sm">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>

                                {/* Actions */}
                                <td className="py-4 px-6 text-center">
                                    <div className="flex justify-center gap-3">
                                        {/* Edit */}
                                        <button
                                            onClick={() => handleEdit(user)}
                                            className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            title="Edit user"
                                        >
                                            <Pencil size={18} color="gray"/>
                                        </button>

                                        {/* Delete */}
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                                            title="Delete user"
                                        >
                                            <Trash2 size={18} color="red"/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserTable;
