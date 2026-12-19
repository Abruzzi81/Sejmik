const express = require("express");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const { createMoPService } = require("./modules/MoP/MoP.service");
const { createMoPController } = require("./modules/MoP/MoP.controller");
const { createMoPRouter } = require("./modules/MoP/MoP.routes");

function createApp({ MoPRepository }) {
    const app = express();

    app.use(requestLogger);
    app.use(express.json());

    const MoPService = createMoPService({
        MoPRepository
    });
    const MoPController = createMoPController(MoPService);

    app.use("/api/sejm/poslowie", createMoPRouter(MoPController));
    app.use(notFound);
    app.use(errorHandler);


    return app;
}

module.exports = { createApp };