import { Warehouse } from "./model";

async function getWarehouses() {
    return await Warehouse.findAll();
}

export const newWarehouseService = () => {
    return {
        getWarehouses
    }
}
