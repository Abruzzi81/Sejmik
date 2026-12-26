const SORT_COLUMNS = {
    id: "id"
};

function toParty(row) {
    if (!row) return null;
    return {
        id: row.id,
        name: row.name,
        abbreviation: row.abbreviation,
        leader: row.leader,
        status: row.status
    };
}

function createPartiesRepository(db) {
    const parties = {

        async create({ name, abbreviation = null, leader, status = "ACTIVE" }) {
            const [row] = await db("parties")
                .insert({ name, abbreviation, leader, status })
                .returning("*");
            return toParty(row);
        },

        async getById(id) {
            return toParty(await db("parties").where({ id }).first());
        },

        async lockById(id) {
            return toParty( await db("parties")
                .where({ id })
                .forUpdate()
                .first()
            );
        },

        async list({ status, page = 1, limit = 20, sort = "" } = {}) {
            
            const base = db("parties").modify(qb => {
                if (status) qb.where("status", status);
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

            return { items: rows.map(toParty), total: Number(countRow?.count ?? 0) };
        },

        async updateStatus(id, status) {
            const [updated] = await db("parties")
                .where({ id })
                .update({ status })
                .returning("*");

            return toParty(updated);
        }
    };

    return { parties };
}

function createKnexUnitOfWork(db) {
    return {
        runInTransaction: fn => db.transaction(trx =>
            fn(createPartiesRepository(trx)))
    };
}

module.exports = { createPartiesRepository, createKnexUnitOfWork };