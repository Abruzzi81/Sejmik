const { Router } = require("express");
const validate = require("../../middleware/validate");
const { idParams, createMoPBody, listMoPQuery } = require("./MoP.schemas");

function createMoPRouter(controller) {
    const router = Router();

    router.get("/", validate({ query: listMoPQuery }), controller.list);
    router.get("/:id", validate({ params: idParams }), controller.getById);
    router.post("/", validate({ body: createMoPBody }), controller.create);

    return router;
}
module.exports = { createMoPRouter };