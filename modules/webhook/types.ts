import z from "zod"

export const WebhookPayloadSchema = z.object({
    request_id: z.string(),
    send_date: z.string(),
    data: z.object({
        vendor: z.string(),
        reference: z.string(),
        qty_total: z.number(),
        details: z.array(z.object({
            product_name: z.string(),
            sku_barcode: z.string(),
            qty: z.number()
        }))
    })
})

export type WebhookPayloadDTO = z.infer<typeof WebhookPayloadSchema>
