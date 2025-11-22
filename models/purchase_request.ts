import { DataTypes } from "sequelize";
import { getDb } from "../utils/db";
import { Warehouse } from "./warehouse";
import { Product } from "./product";

const db = await getDb();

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
});

PurchaseRequest.hasMany(PurchaseRequestItem, {
    onDelete: "CASCADE"
});
PurchaseRequestItem.belongsTo(PurchaseRequest);
