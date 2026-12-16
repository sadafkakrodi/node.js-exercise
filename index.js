import { routeHello, routeAPINames, routeWeather } from "./routes.js";
import express, {} from "express";
import path from "path";
const server = express();
const port = 3000;
server.get("/components/weather", function (req, res) {
    const filePath = path.join(process.cwd(), "public", "weather.html");
    res.setHeader("Content-Type", "text/html");
    res.sendFile(filePath);
});
server.listen(port, function () {
    console.log("Listening on " + port);
});