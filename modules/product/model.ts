import { DataTypes } from "sequelize";
import { getDb } from "@utils/db.js";

const db = getDb();

export const Product = db.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    sku: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
}, {
    tableName: "products",
    createdAt: "created_at",
    updatedAt: "updated_at"
});
