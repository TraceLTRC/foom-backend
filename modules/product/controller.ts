import { SendErrorResponse } from "@utils/http";
import { Request, Response } from "express";
import { newProductService } from "./service";

const service = newProductService();

export async function getAll(
    _: Request<{}, {}, {}>,
    res: Response
) {
    try {
        return await service.getProducts();
    } catch (e) {
        console.log("failed to get all products")
        console.log(e)
        SendErrorResponse(res, "Unknown error", 500);
    }
}
