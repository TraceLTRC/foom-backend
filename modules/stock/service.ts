import { Warehouse } from "@modules/warehouse";
import { Stock } from "./model";
import { Product } from "@modules/product";

async function getStocks() {
    return await Stock.findAll({
        attributes: ["quantity"],
        include: [
            {
                model: Warehouse,
                as: "warehouse",
                attributes: ["id", "name"]
            },
            {
                model: Product,
                as: "product",
                attributes: ["id", "name", "sku"]
            }
        ]
    });
}

export const newStockService = () => {
    return {
        getStocks
    }
}
