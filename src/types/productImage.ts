export interface ProductImage {
    id: number
    imageUrl: string
    isMain: boolean
    productId: number

    createdAt: string
    updatedAt?: string
}