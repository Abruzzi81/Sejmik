const { NotFoundError, ConflictError, ValidationError } = require("../../errors/AppError");

function createMoPService({ MoPRepository }) {
    async function listMoP(filters) {
        return MoPRepository.list(filters);
    }

    return { listMoP };
}

module.exports = { createMoPService };