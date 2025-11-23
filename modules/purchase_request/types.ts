import z from "zod";
import { Status, StatusEnum } from "./model";

export type PurchaseRequestDAO = {
    id: number,
    reference: string,
    warehouse_id: number,
    status: Status,
    created_at: Date,
    updated_at: Date,
    items: {
        id: number,
        quantity: number
        product: {
            name: string,
            sku: string
        }
    }[]
};

export const CreatePurchaseRequestSchema = z.object({
    reference: z.string(),
    warehouse_id: z.number(),
    items: z.array(z.object({
        product_id: z.number(),
        quantity: z.number()
    }))
});

export type CreatePurchaseRequestDTO = z.infer<typeof CreatePurchaseRequestSchema>;

export const UpdatePurchaseRequestSchema = z.object({
    reference: z.string(),
    status: z.literal(Object.values(StatusEnum)),
    warehouse_id: z.number(),
    items: z.array(z.object({
        product_id: z.number(),
        quantity: z.number()
    }))
});

export type UpdatePurchaseRequestDTO = z.infer<typeof UpdatePurchaseRequestSchema>;

export type SendWebhookPayload = {
    vendor: "PT FOOM LAB GLOBAL",
    reference: string,
    qty_total: number,
    details: {
        product_name: string,
        sku_barcode: string,
        qty: number
    }[]
}
