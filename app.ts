import 'dotenv/config'

import express from 'express'
import type { Express } from 'express'
import purchaseRequestRouter from 'modules/purchase_request'
import webhookRouter from 'modules/webhook'

const app: Express = express();

app.use(express.json())

app.use("/purchase/request", purchaseRequestRouter)
app.use("/webhook/recieve-stock", webhookRouter)


export default app
