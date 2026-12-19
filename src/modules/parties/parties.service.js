const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");

function createPartiesService({ partiesRepository }) {

    async function createParty(input) {
        return partiesRepository.create( { ...input } );
    }

    async function getParty(id) {
        const party = await partiesRepository.findById(id);

        if (!party) throw new NotFoundError("Party");

        return party;
    }

    async function listParties(filters = {}) {
        return partiesRepository.list(filters);
    }

    async function changeStatus(id, status) {
        const party = await partiesRepository.findById(id);

        if(!party) throw new NotFoundError("Party");

        party.status = status;

        return partiesRepository.updateStatus(id, status);
    }


    return { createParty, getParty, listParties, changeStatus };
}

module.exports = { createPartiesService };