export interface ProductVariant {
    id: number
    color: string
    material: string
    pattern?: string
    priceAdjustment: number

    productId: number

    createdAt: string
    updatedAt?: string
}