import { getDb } from "@utils/db";
import { PurchaseRequest, PurchaseRequestItem, StatusEnum } from "./model";
import { CreatePurchaseRequestDTO, UpdatePurchaseRequestDTO } from "./types";
import { InvalidStateError, NoRowsError } from "@utils/errors";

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
    });
}

async function update(id: number, data: UpdatePurchaseRequestDTO) {
    const db = getDb();

    return await db.transaction(async t => {
        const header = await PurchaseRequest.findOne({
            where: { id },
            transaction: t
        });

        if (!header) {
            throw new NoRowsError();
        }

        const headerJson = header.toJSON();

        if (headerJson.status !== StatusEnum.DRAFT) {
            throw new InvalidStateError();
        }

        header.set({
            reference: data.reference,
            warehouse_id: data.warehouse_id,
            status: data.status,
        });

        await header.save({
            transaction: t
        });

        await PurchaseRequestItem.destroy({
            where: {
                purchase_request_id: headerJson.id
            },
            transaction: t
        });

        data.items.map(x => {
            return Object.assign(x, { "purchase_request_id": headerJson.id })
        });

        await PurchaseRequestItem.bulkCreate(data.items, {
            transaction: t
        });
    });
}

async function deleteById(id: number) {
    const db = getDb();

    return await db.transaction(async t => {
        const header = await PurchaseRequest.findOne({
            where: { id },
            transaction: t
        });

        if (!header) {
            throw new NoRowsError();
        }

        const headerJson = header.toJSON();

        if (headerJson.status !== StatusEnum.DRAFT) {
            throw new InvalidStateError();
        }

        await PurchaseRequestItem.destroy({
            where: {
                purchase_request_id: headerJson.id
            }
        });

        await header.destroy({
            transaction: t
        });
    });
}

export const createPurchaseRequestService = () => {
    return {
        create,
        update,
        deleteById
    }
}
