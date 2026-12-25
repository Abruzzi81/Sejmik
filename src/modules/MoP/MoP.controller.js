const { toMoPResponse } = require("./MoP.mapper");

function createMoPController(MoPService) {
    return {

        async create(req, res) {
            const mop = await MoPService.createMoP(req.validated.body);
            res
                .status(201)
                .location(`/api/poslowie/${mop.id}`)
                .json(toMoPResponse(mop));
        },

        async getById(req, res) {
            const mop = await MoPService.getMoP(req.validated.params.id);
            res.json(toMoPResponse(mop));
        },

        async list(req, res) {
            const { items, meta } = await MoPService.listMoP(req.validated.query);
            res.json({
                items: items.map(toMoPResponse),
                meta
            });
        }
    };
}

module.exports = { createMoPController };