import axiosClient from './axiosClient'
import type { Product, ProductListResponse } from '../types/product.type'

export const productApi = {
  getAll: (): Promise<ProductListResponse> => {
    return axiosClient.get('/products')
  },

  getById: (id: string | number): Promise<Product> => {
    return axiosClient.get(`/products/${id}`)
  },
}