import 'dotenv/config'

import express from 'express'
import type { Express } from 'express'
import purchaseRequestRouter from 'modules/purchase_request/router'

const app: Express = express();

app.use(express.json())

app.use("/purchase/request", purchaseRequestRouter)

export default app
