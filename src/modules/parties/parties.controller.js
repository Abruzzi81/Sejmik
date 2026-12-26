const { toPartyResponse } = require('./parties.mapper');

function createPartiesController(partiesService) {
    return {

        async create(req, res) {
            const party = await partiesService.createParty(req.validated.body);
            res.status(201)
                .location(`/api/parties/${party.id}`)
                .json(toPartyResponse(party));
        },

        async getById(req, res) {
            const party = await partiesService.getParty(req.validated.params.id);
            res.json(toPartyResponse(party));
        },

        async list(req, res) {
            const parties = await partiesService.listParties(req.validated.query);
            res.json({
                data: parties.items,
                meta: parties.meta
            });
        },

        async changeStatus(req, res) {
            const party = await partiesService.changeStatus(req.validated.params.id,
                req.validated.body.status);

            res.json(toPartyResponse(party));
        },

        async changeLeader(req, res) {
            const party = await partiesService.changeLeader(
                req.validated.params.id,
                req.validated.body.leaderId);

            res.json(toPartyResponse(party));
        }
    };
}

module.exports = { createPartiesController };