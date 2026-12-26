const { Router } = require("express");
const validate = require("../../middleware/validate");
const { idParams, createPartyBody, listPartiesQuery, changeStatusBody, changeLeaderBody } = require("./parties.schemas");

function createPartiesRouter(controller) {
    const router = Router();

    router.get("/", validate({ query: listPartiesQuery }), controller.list);
    router.get("/:id", validate({params: idParams }), controller.getById);
    router.post("/", validate({ body: createPartyBody}), controller.create);
    router.patch("/:id/status", validate({params: idParams, body: changeStatusBody }), controller.changeStatus);
    router.patch("/:id/leader", validate({ params: idParams, body: changeLeaderBody }), controller.changeLeader);

    return router;
}
module.exports = { createPartiesRouter };