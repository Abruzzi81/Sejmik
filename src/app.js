const express = require("express");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const { createMoPService } = require("./modules/MoP/MoP.service");
const { createMoPController } = require("./modules/MoP/MoP.controller");
const { createMoPRouter } = require("./modules/MoP/MoP.routes");

const { createPartiesService } = require("./modules/parties/parties.service");
const { createPartiesController } = require("./modules/parties/parties.controller");
const { createPartiesRouter } = require("./modules/parties/parties.routes");

function createApp({ MoPRepository, partiesRepository }) {
    const app = express();

    app.use(requestLogger);
    app.use(express.json());

    const MoPService = createMoPService({ MoPRepository });
    const MoPController = createMoPController(MoPService);

    const partiesService = createPartiesService({ partiesRepository });
    const partiesController = createPartiesController(partiesService);

    app.use("/api/sejm/poslowie", createMoPRouter(MoPController));
    app.use("/api/partie", createPartiesRouter(partiesController));

    app.use(notFound);
    app.use(errorHandler);


    return app;
}

module.exports = { createApp };