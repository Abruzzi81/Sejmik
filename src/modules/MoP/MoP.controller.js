const { toMoPResponse } = require("./MoP.mapper");

function createMoPController(MoPService) {
    return {

        async create(req, res) {
            const MoP = await MoPService.createMoP(req.validated.body);
            res.status(201).location('/api/poslowie/${MoP.id}').json(toMoPResponse(MoP));
        },

        async getById(req, res) {
            const MoP = await MoPService.getMoP(req.validated.params.id);
            res.json(toMoPResponse(MoP));
        },

        async list(req, res) {
            const MoP_list = await MoPService.listMoP(req.validated.query);
            res.json(MoP_list.map(toMoPResponse));
        }
    }
}

module.exports = { createMoPController };