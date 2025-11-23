import { Request, Response } from "express";
import { WebhookPayloadDTO } from "./types";
import { newWebhookService } from "./service";
import { SendErrorResponse, SendOKResponse } from "@utils/http";
import { NoRowsError } from "@utils/errors";

const service = newWebhookService();

export async function HandleWebhookRequest(
    req: Request<{}, {}, WebhookPayloadDTO>,
    res: Response
) {
    try {
        await service.handleWebhook(req.body);
        SendOKResponse(res);
    } catch (e) {
        if (e instanceof NoRowsError) {
            SendErrorResponse(res, e.message, 400);
        } else {
            console.log("Failed to handle webhook: " + e);
            SendErrorResponse(res, "Unknown error", 500);
        }
    }
}
