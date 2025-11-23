import { DataTypes } from "sequelize";
import { getDb } from "utils/db"
import { Product } from "modules/product"
import { Warehouse } from "modules/warehouse"

const db = getDb();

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
}, {
    tableName: "stocks",
    createdAt: "created_at",
    updatedAt: "updated_at"
});

Stock.belongsTo(Warehouse, {
    foreignKey: "warehouse_id",
    as: "warehouse"
});
Stock.belongsTo(Product, {
    foreignKey: "product_id",
    as: "product"
});
