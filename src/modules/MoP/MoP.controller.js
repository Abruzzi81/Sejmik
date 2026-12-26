const { toMopResponse } = require("./MoP.mapper");

function createMopsController(MopService) {
    return {

        async create(req, res) {
            const mop = await MopService.createMop(req.validated.body);
            res
                .status(201)
                .location(`/api/poslowie/${mop.id}`)
                .json(toMopResponse(mop));
        },

        async getById(req, res) {
            const mop = await MopService.getMop(req.validated.params.id);
            res.json(toMopResponse(mop));
        },

        async list(req, res) {
            const { items, meta } = await MopService.listMop(req.validated.query);
            res.json({
                items: items.map(toMopResponse),
                meta
            });
        }
    };
}

module.exports = { createMopsController };