const { Router } = require("express");
const validate = require("../../middleware/validate");
const { idParams, listMoPQuery } = require("./MoP.schemas");

function createMoPRouter(controller) {
    const router = Router();

    router.get("/", validate({ query: listMoPQuery }), controller.list);


    return router;
}
module.exports = { createMoPRouter };