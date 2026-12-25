const SORT_COLUMNS = {
    id: "id"
};

function toMoP(row) {
    if (!row) return null;
    return {
        id: row.id,
        name: row.name,
        party: row.party,
        constituency: row.constituency,
        province: row.province,
        voteCount: row.vote_count
    };
}

function createKnexRepositories(db) {
    const mops = {
        async create({ name, party, constituency, province, voteCount = 0 }) {
            const [row] = await db("mops")
                .insert({ name, party, constituency, province, vote_count: voteCount })
                .returning("*");
            return toMoP(row);
        },

        async getById(id) {
            return toMoP(await db("mops").where({ id }).first());
        },

        async list({ party, constituency, province, page = 1, limit = 20, sort = "" } = {}) {
            const base = db("mops").modify(qb => {
                if (party) qb.where("party", party);
                if (constituency) qb.where("constituency", constituency);
                if (province) qb.where("province", province);
            });

            const rawSort = typeof sort === "string" ? sort : "";
            const desc = rawSort.startsWith("-");
            const key = desc ? rawSort.slice(1) : rawSort;
            const column = SORT_COLUMNS[key] ?? "id";

            const [rows, countRow] = await Promise.all([
                base.clone()
                    .select("*")
                    .orderBy(column, desc ? "desc" : "asc")
                    .orderBy("id", "asc")
                    .limit(limit)
                    .offset((page - 1) * limit),
                base.clone().count({ count: "*" }).first()
            ]);

            return { items: rows.map(toMoP), total: Number(countRow?.count ?? 0) };
        }
    }

    return { mops };
}

function createKnexUnitOfWork(db) {
    return {
        runInTransaction: fn => db.transaction(trx =>
            fn(createKnexRepositories(trx)))
    };
}

module.exports = { createKnexRepositories, createKnexUnitOfWork };