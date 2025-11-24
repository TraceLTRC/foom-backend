import 'dotenv/config'

import express from 'express'
import type { Express } from 'express'
import purchaseRequestRouter, { setupPurchaseRequestAssociations } from 'modules/purchase_request'
import webhookRouter from 'modules/webhook'
import productRouter from 'modules/product'
import stockRouter, { setupStockAssociations } from 'modules/stock'
import warehouseRouter from 'modules/warehouse'

const app: Express = express();

app.use(express.json())

setupPurchaseRequestAssociations()
setupStockAssociations()

app.use("/warehouse", warehouseRouter)
app.use("/stocks", stockRouter)
app.use("/products", productRouter)
app.use("/purchase/request", purchaseRequestRouter)
app.use("/webhook/recieve-stock", webhookRouter)


export default app
