import { Warehouse } from "@modules/warehouse";
import { Stock } from "./model";
import { Product } from "@modules/product";

export function setupStockAssociations() {
    Stock.belongsTo(Warehouse, {
        foreignKey: "warehouse_id",
        as: "warehouse"
    });
    Stock.belongsTo(Product, {
        foreignKey: "product_id",
        as: "product"
    });
}
