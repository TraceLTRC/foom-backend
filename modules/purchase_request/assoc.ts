import { Product } from "@modules/product";
import { PurchaseRequest, PurchaseRequestItem } from "./model";
import { Warehouse } from "@modules/warehouse";

export function setupPurchaseRequestAssociations() {
    PurchaseRequest.belongsTo(Warehouse, {
        foreignKey: "warehouse_id",
        as: "warehouse"
    });

    PurchaseRequest.hasMany(PurchaseRequestItem, {
        onDelete: "CASCADE",
        foreignKey: "purchase_request_id",
        as: "items"
    });
    PurchaseRequestItem.belongsTo(PurchaseRequest, {
        foreignKey: "purchase_request_id",
        as: "request"
    });

    PurchaseRequestItem.belongsTo(Product, {
        foreignKey: "product_id",
        as: "product"
    });
}
