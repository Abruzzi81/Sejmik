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


    return { createParty, getParty, listParties, changeStatus };
}

module.exports = { createPartiesService };