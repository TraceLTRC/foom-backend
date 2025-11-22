import { DataTypes } from "sequelize";
import { getDb } from "../utils/db";
import { Warehouse } from "./warehouse"
import { Product } from "./product"

const db = await getDb();

export const Stock = db.define('Stock', {
    warehouse_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: Warehouse,
            key: "id"
        }
    },
    product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: Product,
            key: "id"
        }
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});
