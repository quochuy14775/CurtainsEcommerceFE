import { Product } from "./product"

export interface Category {
    id: number
    name: string
    description?: string

    parentId?: number

    createdAt: string
    updatedAt?: string

    parent?: Category
    children?: Category[]

    products?: Product[]
}

export const mockCategories: Category[] = [
    {
        id: 1,
        name: "Curtains",
        description: "All curtain products",
        createdAt: new Date().toISOString(),
        children: []
    },
    {
        id: 2,
        name: "Blackout Curtains",
        description: "Light blocking curtains",
        parentId: 1,
        createdAt: new Date().toISOString(),
        children: []
    },
    {
        id: 3,
        name: "Sheer Curtains",
        description: "Transparent curtains",
        parentId: 1,
        createdAt: new Date().toISOString(),
        children: []
    },
    {
        id: 4,
        name: "Velvet Curtains",
        description: "Luxury velvet curtains",
        parentId: 1,
        createdAt: new Date().toISOString(),
        children: []
    },
    {
        id: 5,
        name: "Accessories",
        description: "Curtain accessories",
        createdAt: new Date().toISOString(),
        children: []
    }
]