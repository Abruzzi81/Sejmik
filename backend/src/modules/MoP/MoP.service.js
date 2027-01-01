const { partitionBy } = require("../../db/knex");
const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");


function createMopsService({ runInTransaction }) {
    async function createMop(input) {
        return runInTransaction(async ({ mops, parties }) => {

            if (input.partyId !== null && input.partyId !== undefined) {
                const party = await parties.lockById(input.partyId);
                if (!party) throw new NotFoundError("Party");
            }

            return mops.create({ ...input });
        });
    }

    async function getMop(id) {
        return runInTransaction(async ({ mops }) => {
            const mop = await mops.getById(id);

            if (!mop) throw new NotFoundError("MoP");

            return mop;
        });
    }

    async function listMop(query) {
        return runInTransaction(async ({ mops }) => {
            const { items, total } = await mops.list(query);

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

    return { createMop, getMop, listMop };
}

module.exports = { createMopsService };