const { toMoPResponse } = require("./MoP.mapper");

function createMoPController(MoPService) {
    return {
        async list(req, res) {
            const MoP_list = await MoPService.listMoP(req.validated.query);
            res.json(MoP_list.map(toMoPResponse));
        }
    }
}

module.exports = { createMoPController };