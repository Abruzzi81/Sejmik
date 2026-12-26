const { Router } = require("express");
const validate = require("../../middleware/validate");
const { idParams, createMopBody, listMopQuery } = require("./MoP.schemas");

function createMopRouter(controller) {
    const router = Router();

    router.get("/", validate({ query: listMopQuery }), controller.list);
    router.get("/:id", validate({ params: idParams }), controller.getById);
    router.post("/", validate({ body: createMopBody }), controller.create);

    return router;
}
module.exports = { createMopRouter };