import { routeHello, routeAPINames, routeWeather } from "./routes.js";
import express, {} from "express";
const server = express();
const port = 3000;
server.get("/hello", function (_req, res) {
    const response = routeHello();
    res.send(response);
});
server.get("/api/names", async function (_req, res) {
    let response;
    try {
        response = await routeAPINames();
        res.send(response);
    }
    catch (err) {
        console.log(err);
    }
});
server.get("/api/weather/:zipcode", function (req, res) {
    const zipcode = req.params.zipcode;
    if (typeof zipcode !== "string") {
        res.status(400).send("Invalid zipcode");
        return;
    }
    const response = routeWeather({ zipcode });
    res.send(response);
});
server.listen(port, function () {
    console.log("Listening on " + port);
});
//# sourceMappingURL=index.js.map