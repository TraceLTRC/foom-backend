import { DataTypes } from "sequelize";
import { getDb } from "utils/db"

const db = getDb();

export const Warehouse = db.define('Warehouse', {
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
}, {
    tableName: "warehouses",
    createdAt: "created_at",
    updatedAt: "updated_at"
});
