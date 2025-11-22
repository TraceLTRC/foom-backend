import 'dotenv/config'

import express from 'express'

const app = express();
const listenAddr = process.env.LISTEN_ADDRESS ?? '127.0.0.1';
const port = +(process.env.PORT ?? '3000');

app.get('/', (req, res) => {

})

app.listen(port, listenAddr, () => {
    console.log(`server running on ${listenAddr}:${port}`);
});
