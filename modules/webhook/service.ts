import { PurchaseRequest, Status, StatusEnum } from "@modules/purchase_request";
import { WebhookPayloadDTO } from "./types";
import { getDb } from "@utils/db";
import { Stock } from "@modules/stock";
import { Product } from "@modules/product";
import { NoRowsError } from "@utils/errors";

async function handleWebhook(payload: WebhookPayloadDTO) {
    const db = getDb();

    await db.transaction(async t => {
        const purchaseRequestModel = (await PurchaseRequest.findOne({
            where: {
                reference: payload.data.reference
            },
            attributes: ["warehouse_id", "status"],
            transaction: t
        }))?.toJSON<{ "warehouse_id": number, status: Status }>();

        if (!purchaseRequestModel) {
            throw new NoRowsError("warehouse");
        }

        if (purchaseRequestModel.status === StatusEnum.COMPLETED) {
            // Just be done
            return
        }

        const skus = payload.data.details.map(x => x.sku_barcode);

        const products = (await Product.findAll({
            where: { sku: skus },
            attributes: ["id", "sku"],
            transaction: t
        })).map(x => x.toJSON<{ id: string, sku: string }>());

        const productMap = Object.fromEntries(
            products.map(p => [p.sku, p.id])
        );
        
        for (const item of payload.data.details) {
            const product_id = productMap[item.sku_barcode];
            if (!product_id)
                throw new NoRowsError("product: " + item.sku_barcode)

            await Stock.update({
                quantity: item.qty
            }, {
                where: {
                    product_id,
                    warehouse_id: purchaseRequestModel.warehouse_id
                },
                transaction: t
            });
        }
    });
}

export const newWebhookService = () => {
    return {
        handleWebhook
    }
}
