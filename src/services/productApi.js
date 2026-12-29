import { productAllApi } from "./api";

export const getAllProduct = async() => {
    const res = await productAllApi.get(
        "/products"
    )
    
    // console.log(res.data.products)
    return (
        res.data.products
    )

}

export const getProductsbyCategory = async(category) => {
    const res = await productAllApi.get(
        `/products/category/${category}?limit=15`
    )
    return (
        res.data.products
    )

}

export const getProductsById = async(id) => {
    const res = await productAllApi.get(
        `/products/${id}`
    )

    return (
        (res?.data || null)
    )

}

export const getProductSorted = async(category, order)=>{
    const res = await productAllApi.get(
        `/product?sortBy=${category}&order=${order}`
    )
}