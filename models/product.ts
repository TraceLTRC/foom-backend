import { DataTypes } from "sequelize";
import { getDb } from "../utils/db";

const db = await getDb();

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
    },
}, {
        tableName: "products"
});
