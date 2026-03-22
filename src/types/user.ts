export enum UserRole {
    ADMIN = "Admin",
    MANAGER = "Manager",
    CUSTOMER = "Customer"
}

export type User = {
    id: number;
    fullName: string;
    email: string;
    role: UserRole;
    isActive: boolean;
    password?: string;
    confirmPassword?: string;
    phoneNumber?: string;
    avatar?: string;
    createdAt: string;
};

export const UserRoleLabel: Record<UserRole, string> = {
    [UserRole.ADMIN]: "Admin",
    [UserRole.MANAGER]: "Manager",
    [UserRole.CUSTOMER]: "Customer"
};

export const UserRoleBadge: Record<UserRole, string> = {
    [UserRole.ADMIN]: "bg-red-100 text-red-600",
    [UserRole.MANAGER]: "bg-blue-100 text-blue-600",
    [UserRole.CUSTOMER]: "bg-gray-100 text-gray-600"
};


