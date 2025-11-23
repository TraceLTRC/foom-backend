import { DataTypes } from "sequelize";
import { getDb } from "utils/db"

const db = getDb();

export const Stock = db.define('Stock', {
    warehouse_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: "warehouses",
            key: "id"
        }
    },
    product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: "products",
            key: "id"
        }
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "stocks",
    createdAt: "created_at",
    updatedAt: "updated_at"
});
