import { DataTypes } from "sequelize";
import { getDb } from "@utils/db.js";
import { Warehouse } from "@modules/warehouse";
import { Product } from "@modules/product";

const db = getDb();

export const StatusEnum = {
    DRAFT: 0,
    PENDING: 1,
    COMPLETED: 2
} as const;
export type Status = typeof StatusEnum[keyof typeof StatusEnum];

export const PurchaseRequest = db.define('PurchaseRequest', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    reference: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    warehouse_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: Warehouse,
            key: "id"
        }
    },
    status: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "purchase_request",
    createdAt: "created_at",
    updatedAt: "updated_at"
});

export const PurchaseRequestItem = db.define('PurchaseRequestItem', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    purchase_request_id: {
        type: DataTypes.INTEGER,
        references: {
            model: PurchaseRequest,
            key: "id"
        },
        primaryKey: true
    },
    product_id: {
        type: DataTypes.INTEGER,
        references: {
            model: Product,
            key: "id"
        },
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    "tableName": "purchase_request_item",
    createdAt: "created_at",
    updatedAt: "updated_at"
});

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
