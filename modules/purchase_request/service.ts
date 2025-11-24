import { getDb } from "@utils/db";
import { PurchaseRequest, PurchaseRequestItem, StatusEnum } from "./model";
import { CreatePurchaseRequestDTO, PurchaseRequestDAO, SendWebhookPayload, UpdatePurchaseRequestDTO } from "./types";
import { InvalidStateError, NoRowsError } from "@utils/errors";
import { Product } from "@modules/product";
import { Warehouse } from "@modules/warehouse";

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

    await db.transaction(async t => {
        const header = await PurchaseRequest.findByPk(id, {
            transaction: t
        });

        if (!header) {
            throw new NoRowsError();
        }

        if ((header as any).status !== StatusEnum.DRAFT) {
            throw new InvalidStateError();
        }

        await header.update({
            reference: data.reference,
            warehouse_id: data.warehouse_id,
            status: data.status,
        }, {
            transaction: t
        });

        await PurchaseRequestItem.destroy({
            where: {
                purchase_request_id: (header as any).id
            },
            transaction: t
        });

        data.items.map(x => {
            return Object.assign(x, { "purchase_request_id": (header as any).id })
        });

        await PurchaseRequestItem.bulkCreate(data.items, {
            transaction: t
        });

        if (data.status === StatusEnum.PENDING) {
            await sendWebhook((header as any).id); // This has to be awaited in case there is an error
        }
    });
}

async function deleteById(id: number) {
    const db = getDb();

    return await db.transaction(async t => {
        const header = await PurchaseRequest.findByPk(id, {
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

async function sendWebhook(purchaseRequestId: number) {
    const purchaseRequest = (await PurchaseRequest.findOne({
        where: {
            id: purchaseRequestId
        },
        include: [{
            model: PurchaseRequestItem,
            as: "items",
            attributes: ["quantity", "id"],
            include: [{
                model: Product,
                as: "product",
                attributes: ["name", "sku"]
            }]
        }]
    }))?.toJSON<PurchaseRequestDAO>()

    if (!purchaseRequest) {
        // Code should never reach here
        console.warn("Purchase request was successfully updated but could not be found after!")
        return;
    }

    const payload: SendWebhookPayload = {
        vendor: "PT FOOM LAB GLOBAL",
        reference: purchaseRequest.reference,
        qty_total: purchaseRequest.items.reduce((prev, curr) => {
            return prev + curr.quantity
        }, 0),
        details: purchaseRequest.items.map(x => {
            return {
                product_name: x.product.name,
                sku_barcode: x.product.sku,
                qty: x.quantity
            }
        })
    }

    await fetch(process.env.FOOMID_API_ENDPOINT ?? "", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
            "secret-key": process.env.FOOMID_API_SECRET ?? "",
            "Content-Type": "application/json"
        }
    });
}

async function getAll() {
    return (await PurchaseRequest.findAll({
        attributes: ["id", "reference", "status"],
        include: [
            {
                model: Warehouse,
                attributes: ["id", "name"],
                as: "warehouse"
            },
        ]
    })).map(x => x.toJSON());
}

async function getOne(id: number) {
    return (await PurchaseRequest.findByPk(id, {
        attributes: ["id", "reference", "status"],
        include: [
            {
                model: Warehouse,
                attributes: ["id", "name"],
                as: "warehouse"
            },
            {
                model: PurchaseRequestItem,
                attributes: ["quantity"],
                as: "items",
                include: [
                    {
                        model: Product,
                        attributes: ["id", "name", "sku"],
                        as: "product"
                    }
                ]
            }
        ]
    }))?.toJSON();
}

export const createPurchaseRequestService = () => {
    return {
        create,
        update,
        deleteById,
        sendWebhook,
        getAll,
        getOne
    }
}
