const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");
const notFound = require("../../middleware/notFound");

function createMoPService({ MoPRepository }) {

    async function createMoP(input) {
        return MoPRepository.create({ ...input });
    }

    async function getMoP(id) {
        const MoP = await MoPRepository.getById(id);

        if(!MoP) throw new NotFoundError("MoP");

        return MoP;
    }

    async function listMoP(filters) {
        return MoPRepository.list(filters);
    }

    return { createMoP, getMoP, listMoP };
}

module.exports = { createMoPService };