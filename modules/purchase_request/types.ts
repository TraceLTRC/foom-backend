import z from "zod";

export const CreatePurchaseRequestSchema = z.object({
    reference: z.string(),
    warehouse_id: z.number(),
    items: z.array(z.object({
        product_id: z.number(),
        quantity: z.number()
    }))
});

export type CreatePurchaseRequestDTO = z.infer<typeof CreatePurchaseRequestSchema>;
