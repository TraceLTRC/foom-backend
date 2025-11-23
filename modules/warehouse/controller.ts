import { Request, Response } from "express";
import { newWarehouseService } from "./service";
import { SendErrorResponse, SendOKResponse } from "@utils/http";

const service = newWarehouseService();

export async function getAll(
    _: Request,
    res: Response
) {
    try {
        const warehouses = (await service.getWarehouses()).map(x => x.toJSON());
        SendOKResponse(res, warehouses)
    } catch (e) {
        console.log("failed to get warehouses")
        console.log(e)
        SendErrorResponse(res, "Unknown error", 500)
    }
} 
