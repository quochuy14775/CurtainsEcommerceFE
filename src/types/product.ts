import {ProductImage} from "@/types/productImage";
import {ProductVariant} from "@/types/productVariant";
import {Category} from "@/types/category";

export interface Product {
    id: number
    name: string
    description?: string
    basePrice: number
    isCustomSize: boolean
    isActive: boolean
    categoryId: number
    createdAt: string
    thumbnail: string
    category?: Category
    variants?: ProductVariant[]
}

export type CreateProductRequest = {
    id?: number
    name: string
    description?: string
    basePrice: number
    isCustomSize: boolean
    isActive: boolean
    categoryId: number

    // 🔥 QUAN TRỌNG
    thumbnail: File | null
}
export type UpdateProductRequest = {
    name: string
    description?: string
    basePrice: number
    isCustomSize: boolean
    isActive: boolean
    categoryId: number

    // 🔥 QUAN TRỌNG
    thumbnail: File | null
}