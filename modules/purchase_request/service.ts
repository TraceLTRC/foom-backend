import { getDb } from "@utils/db";
import { PurchaseRequest, PurchaseRequestItem, StatusEnum } from "./model";
import { CreatePurchaseRequestDTO } from "./types";

async function create(data: CreatePurchaseRequestDTO) {
    const db = getDb();

    return await db.transaction(async t => {
        const header = await PurchaseRequest.create({
            reference: data.reference,
            warehouse_id: data.warehouse_id,
            status: StatusEnum.DRAFT
        }, {
            transaction: t
        });

        data.items.map(x => {
            return Object.assign(x, { "purchase_request_id": header.toJSON().id })
        })

        await PurchaseRequestItem.bulkCreate(data.items, {
            transaction: t
        });

        return header;
    });
}

export const createService = () => {
    return {
        create
    }
}
