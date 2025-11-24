import { Warehouse } from "./model";

async function getWarehouses() {
    return await Warehouse.findAll({
        attributes: ["id", "name"]
    });
}

export const newWarehouseService = () => {
    return {
        getWarehouses
    }
}
