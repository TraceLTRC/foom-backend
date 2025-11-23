import z from "zod";
import { StatusEnum } from "./model";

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
