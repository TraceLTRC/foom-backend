import { SendErrorResponse, SendOKResponse } from "@utils/http";
import { Request, Response } from "express";
import { newStockService } from "./service";

const service = newStockService();

export async function getAll(
    _: Request,
    res: Response
) {
    try {
        const stocks = (await service.getStocks()).map(x => x.toJSON());
        SendOKResponse(res, stocks)
    } catch (e) {
        console.log("could not get all stocks!");
        console.log(e);
        SendErrorResponse(res, "Unknown error", 500);
    }
}
