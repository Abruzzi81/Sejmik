const { limit } = require("../../db/knex");
const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");

function createPartiesService({ runInTransaction }) {

    async function createParty(input) {
        return runInTransaction(async ({ parties }) => {
            return parties.create({ ...input });
        });
    }

    async function getParty(id) {
        return runInTransaction(async ({ parties }) => {
            const party = await parties.getById(id);

            if (!party) throw new NotFoundError("Party");

            return party;
        });
    }

    async function listParties(query) {
        return runInTransaction(async ({ parties }) => {
            const { items, total } = await parties.list(query);

            return {
                items,
                meta: {
                    page: query.page,
                    limit: query.limit,
                    total,
                    totalPages: Math.ceil(total / query.limit)
                }
            };
        });
    }

    async function changeStatus(id, status) {
        return runInTransaction(async ({ parties }) => {
            const party = await parties.lockById(id);

            if (!party) throw new NotFoundError("Party");

            return parties.updateStatus(id, status);
        });
    }

    async function changeLeader(partyId, leaderId) {
        return runInTransaction(async ({ parties, mops }) => {

            const party = await parties.getById(partyId);

            if(!party) throw new NotFoundError("Party");

            const leader = await mops.lockById(leaderId);

            if(!leader) throw new NotFoundError("MoP");

            if (leader.partyId !== partyId) {
                throw new ValidationError(
                    `Chosen mop is not a member of party ${party.name}`
                );
            }

            return parties.updateLeader(partyId, leaderId);
        });
    }


    return { createParty, getParty, listParties, changeStatus, changeLeader };
}

module.exports = { createPartiesService };