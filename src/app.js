const express = require("express");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const { createMopsService } = require("./modules/MoP/MoP.service");
const { createMopsController } = require("./modules/MoP/MoP.controller");
const { createMopRouter } = require("./modules/MoP/MoP.routes");

const { createPartiesService } = require("./modules/parties/parties.service");
const { createPartiesController } = require("./modules/parties/parties.controller");
const { createPartiesRouter } = require("./modules/parties/parties.routes");

function createApp({ runInTransaction }) {
    const app = express();

    app.use(requestLogger);
    app.use(express.json());

    // Services
    const mopService = createMopsService({ runInTransaction });
    const partiesService = createPartiesService({ runInTransaction });

    // Controllers
    const mopController = createMopsController(mopService);
    const partiesController = createPartiesController(partiesService);

    // Routes
    app.use("/api/poslowie", createMopRouter(mopController));
    app.use("/api/partie", createPartiesRouter(partiesController));

    app.use(notFound);
    app.use(errorHandler);


    return app;
}

module.exports = { createApp };