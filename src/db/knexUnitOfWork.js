const { createMopsRepository } = require("../modules/MoP/MoP.repository.knex");
const { createPartiesRepository } = require("../modules/parties/parties.repository.knex");

function createKnexRepositories(db) {
    return {
        mops: createMopsRepository(db).mops,
        parties: createPartiesRepository(db).parties
    };
}

function createKnexUnitOfWork(db) {
    return {
        runInTransaction(fn) {
            return db.transaction(async trx => {
                const repositories = createKnexRepositories(trx);

                return fn(repositories);
            });
        }
    };
}

module.exports = { createKnexUnitOfWork };