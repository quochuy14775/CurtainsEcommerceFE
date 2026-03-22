"use client";
import React, { useState, useEffect } from "react";
import { User, UserRole } from "@/types/user";
import toast from "react-hot-toast";
import CustomDropdown from "@/common/CustomDropdown";
import {
    AdminIcon,
    CustomerIcon,
    ManagerIcon,
    StatusOptions,
    FullNameIcon,
    PasswordIcon,
    PhoneIcon, EmailIcon,
} from "@/common/Icon";
import { FormField } from "@/common/FormField";
import { InputField } from "@/common/InputField";
import {handleApiError} from "@/app/ultis/handleApiError";

interface UserFormProps {
    user?: User | null;
    onClose: () => void;
    onSave: (user: User) => void;
}

const UserForm: React.FC<UserFormProps> = ({
                                               user,
                                               onClose,
                                               onSave,
                                           }) => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        role: UserRole.CUSTOMER,
        password: "",
        confirmPassword: "",
        isActive: true,
        phoneNumber: "",
        avatar: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        if (user) {
            setFormData({
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                password: "",
                confirmPassword: "",
                isActive: user.isActive,
                phoneNumber: user.phoneNumber || "",
                avatar: user.avatar || "",
            });
        }
    }, [user]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "role"
                    ? (value as UserRole)
                    : name === "isActive"
                        ? value === "true"
                        : value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let fieldErrors: Record<string, string> = {};

        const userData: User = {
            id: user?.id || 0,
            fullName: formData.fullName,
            email: formData.email,
            role: formData.role,
            password: formData.password,
            confirmPassword: formData.confirmPassword,
            isActive: formData.isActive,
            phoneNumber: formData.phoneNumber || undefined,
            avatar: formData.avatar || undefined,
            createdAt: user?.createdAt || new Date().toISOString(),
        };

        try {
            await onSave(userData);
        } catch (error) {
            const apiErrors = handleApiError(error);

            if (apiErrors) {
                fieldErrors = { ...apiErrors };
            }
        }

        // FE validation
        if (!user && formData.password !== formData.confirmPassword) {
            fieldErrors.confirmPassword = "Passwords do not match";
        }

        // nếu có lỗi thì show
        if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
            return;
        }

        console.log(errors)
    };

    const roleIcon =
        formData.role === UserRole.ADMIN
            ? <AdminIcon />
            : formData.role === UserRole.MANAGER
                ? <ManagerIcon />
                : <CustomerIcon />;

    const statusIcon =
        StatusOptions.find(
            (s) => s.value === formData.isActive
        )?.icon;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 animate-in fade-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {user ? "Edit User" : "Add New User"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}
                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Full Name */}
                        <FormField
                            label="Full Name"
                            icon={<FullNameIcon className="w-4 h-4 text-gray-6" />}
                        >
                            <InputField
                                name="fullName"
                                value={formData.fullName}
                                placeholder="John Doe"
                                onChange={handleChange}
                                error={errors.fullName}
                                leftIcon={<FullNameIcon className="w-4 h-4 text-gray-6"/>}
                            />
                        </FormField>

                        {/* Email */}
                        <FormField
                            label="Email"
                            icon={<EmailIcon className="w-4 h-4 text-gray-6"/>}
                        >
                            <InputField
                                type="email"
                                name="email"
                                placeholder="JohnDoe@gmail.com"
                                value={formData.email}
                                onChange={handleChange}
                                leftIcon={<EmailIcon  className="w-4 h-4 text-gray-6"/>}
                                error={errors.email}
                            />
                        </FormField>

                        {/* Role */}
                        <FormField
                            label="Role"
                            icon={roleIcon}
                        >
                            <CustomDropdown<UserRole>
                                value={formData.role}
                                onChange={(val) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        role: val,
                                    }))
                                }
                                options={[
                                    {
                                        label: "Customer",
                                        value: UserRole.CUSTOMER,
                                        icon: <CustomerIcon />,
                                        selectedClass: "hover:bg-gray-5 hover:text-white",
                                        hoverClass: "hover:bg-gray-5 hover:text-white",
                                    },
                                    {
                                        label: "Manager",
                                        value: UserRole.MANAGER,
                                        icon: <ManagerIcon />,
                                        selectedClass: "hover:bg-gray-5 hover:text-white",
                                        hoverClass: "hover:bg-gray-5 hover:text-white",
                                    },
                                    {
                                        label: "Admin",
                                        value: UserRole.ADMIN,
                                        icon: <AdminIcon />,
                                        selectedClass: "hover:bg-gray-5 hover:text-white",
                                        hoverClass: "hover:bg-gray-5 hover:text-white",
                                    },
                                ]}
                            />
                        </FormField>

                        {/* Status */}
                        <FormField
                            label="Status"
                            icon={statusIcon}
                        >
                            <CustomDropdown
                                value={formData.isActive}
                                options={StatusOptions}
                                onChange={(value) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        isActive: value,
                                    }))
                                }
                            />
                        </FormField>

                        {/* Password */}
                        {!user && (
                            <>
                                {/* Password */}
                                <FormField
                                    label="Password"
                                    icon={<PasswordIcon className="w-4 h-4 text-gray-6" />}
                                >
                                    <InputField
                                        type="password"
                                        name="password"
                                        placeholder="Enter password (min 6 characters)"
                                        value={formData.password}
                                        onChange={handleChange}
                                        error={errors.password}
                                        leftIcon={<PasswordIcon className="w-4 h-4 text-gray-6" />}
                                    />
                                </FormField>

                                {/* Confirm Password */}
                                <FormField
                                    label="Confirm Password"
                                    icon={<PasswordIcon className="w-4 h-4 text-gray-6" />}
                                >
                                    <InputField
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Re-Enter password"
                                        value={formData.confirmPassword}
                                        error={errors.confirmPassword}
                                        onChange={handleChange}
                                        leftIcon={<PasswordIcon className="w-4 h-4 text-gray-6" />}
                                    />
                                </FormField>
                            </>
                        )}

                        {/* Phone */}
                        <FormField
                            label="Phone"
                            icon={<PhoneIcon className="w-4 h-4 text-gray-600" />}
                            colSpan="md:col-span-2"
                            centered
                        >
                            <div className="w-full md:max-w-md">
                                <InputField
                                    name="phoneNumber"
                                    placeholder="0123-456-789"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    error={errors.phoneNumber}
                                    leftIcon={<PhoneIcon className="w-4 h-4 text-gray-600" />}
                                />
                            </div>
                        </FormField>


                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-4 pt-6 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-lg text-meta-2 bg-red-light-2 hover:bg-blue-light hover:text-gray-2 font-medium transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg  text-meta-2 bg-green-light-2 hover:bg-blue-light hover:text-gray-2 font-medium shadow-md transition"
                        >
                            {user ? "Update User" : "Add User"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
