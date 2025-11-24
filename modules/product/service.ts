import { Product } from "./model";

async function getProducts() {
    return await Product.findAll({
        attributes: ["id", "name", "sku"]
    });
}

export function newProductService() {
    return {
        getProducts
    }
}
