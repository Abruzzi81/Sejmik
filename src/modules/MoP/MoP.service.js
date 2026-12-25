const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");


function createMoPService({ runInTransaction }) {
    async function createMoP(input) {
        return runInTransaction(async ({ mops }) => {
            return mops.create({ ...input });
        });
    }

    async function getMoP(id) {
        return runInTransaction(async ({ mops }) => {
            const mop = await mops.getById(id);

            if (!mop) throw new NotFoundError("MoP");

            return mop;
        });
    }

    async function listMoP(query) {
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

    return { createMoP, getMoP, listMoP };
}

module.exports = { createMoPService };