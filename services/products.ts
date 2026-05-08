import {data} from '../data';

export const getAllProducts = () => {
    return data.products;
}

export const getProductsById = (id: number) => {
    return data.products.find(item => item.id === id);
}

export const getProductsByCategoryId = (categoryId: number) => {
    return data.products.filter(item => item.idCategory === categoryId);
}