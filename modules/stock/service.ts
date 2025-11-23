import { Stock } from "./model";

async function getStocks() {
    return await Stock.findAll();
}

export const newStockService = () => {
    return {
        getStocks
    }
}
