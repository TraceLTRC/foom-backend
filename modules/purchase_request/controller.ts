import { type Request, type Response } from "express";
import { UpdatePurchaseRequestDTO, type CreatePurchaseRequestDTO } from "."
import { createPurchaseRequestService } from "./service";
import { SendErrorResponse, SendOKResponse } from "@utils/http";
import { ForeignKeyConstraintError, UniqueConstraintError } from "sequelize";
import { InvalidStateError, NoRowsError } from "@utils/errors";

const service = createPurchaseRequestService();

export async function CreatePurchaseRequest(
    req: Request<{}, {}, CreatePurchaseRequestDTO>,
    res: Response
) {
    try {
        await service.create(req.body);
        SendOKResponse(res);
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

export async function UpdatePurchaseRequest(
    req: Request<{ "id": string }, {}, UpdatePurchaseRequestDTO>,
    res: Response
) {
    const id = +req.params.id;
    try {
        await service.update(+req.params.id, req.body)
        SendOKResponse(res)
    } catch (e) {
        if (e instanceof UniqueConstraintError) {
            // Same reference key
            SendErrorResponse(res, "Reference already exists!", 409);
        } else if (e instanceof ForeignKeyConstraintError) {
            //TODO: Currently returns 400 and no info on which id is wrong
            SendErrorResponse(res, "Product ID or Warehouse ID is invalid", 400);
        } else if (e instanceof NoRowsError) {
            SendErrorResponse(res, "Purchase request of id " + id + " does not exist!", 404);
        } else if (e instanceof InvalidStateError) {
            SendErrorResponse(res, "Purchase request is not in DRAFT status", 400)
        } else {
            console.log(e);
            SendErrorResponse(res, "Unknown error occured", 500);
        }
    }
}

export async function DeletePurchaseRequest(
    req: Request<{ "id": string }, {}, {}>,
    res: Response
) {
    const id = +req.params.id;

    try {
        await service.deleteById(id)
        SendOKResponse(res);
    } catch (e) {
        if (e instanceof NoRowsError) {
            SendErrorResponse(res, "Purchase request of id " + id + " does not exist!", 404);
        } else if (e instanceof InvalidStateError) {
            SendErrorResponse(res, "Purchase request is not in DRAFT status", 400)
        } else {
            console.log(e);
            SendErrorResponse(res, "Unknown error occured", 500);
        }
    }
}

export async function GetAllPurchaseRequest(
    _: Request,
    res: Response
) {
    try {
        const purchaseRequests = await service.getAll();
        SendOKResponse(res, purchaseRequests)
    } catch (e) {
        console.log("failed to get all purchase request");
        console.log(e);
        SendErrorResponse(res, "Unknown error occured", 500);
    }
}

export async function GetOnePurchaseRequest(
    req: Request<{ "id": string }>,
    res: Response
) {
    const id = +req.params.id;

    try {
        const purchaseRequests = await service.getOne(id);
        if (!purchaseRequests) {
            SendErrorResponse(res, "Not found", 404);
            return;
        }

        SendOKResponse(res, purchaseRequests)
    } catch (e) {
        console.log("failed to get purchase request with id " + id);
        console.log(e);
        SendErrorResponse(res, "Unknown error occured", 500);
    }
}
