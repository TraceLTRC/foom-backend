import { Product } from "./model";

async function getProducts() {
    return await Product.findAll();
}

export function newProductService() {
    return {
        getProducts
    }
}
