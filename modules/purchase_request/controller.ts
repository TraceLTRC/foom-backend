import { type Request, type Response } from "express";
import { type CreatePurchaseRequestDTO } from "."
import { createService } from "./service";
import { SendErrorResponse, SendOKResponse } from "@utils/http";
import { ForeignKeyConstraintError, UniqueConstraintError } from "sequelize";

const service = createService();

export async function CreatePurchaseRequest(
    req: Request<{}, {}, CreatePurchaseRequestDTO>,
    res: Response<{}>
) {
    try {
        const purchaseRequest = await service.create(req.body);
        SendOKResponse(res, purchaseRequest);
    } catch (e) {
        if (e instanceof UniqueConstraintError) {
            // Same reference key
            SendErrorResponse(res, "Reference already exists!", 409);
        } else if (e instanceof ForeignKeyConstraintError) {
            //TODO: Currently returns 400 and no info on which id is wrong
            SendErrorResponse(res, "Product ID or Warehouse ID is invalid", 400);
        } else {
            console.log(e);
            SendErrorResponse(res, "Unknown error occured", 500);
        }
    }
}
