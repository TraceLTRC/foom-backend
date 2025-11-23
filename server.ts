import app from "./app.ts"

const listenAddress = process.env.LISTEN_ADDRESS ?? "127.0.0.1"
const port = +(process.env.PORT ?? "3000")

app.listen(port, listenAddress, () => {
    console.log("Listening on " + listenAddress + ":" + port);
});
