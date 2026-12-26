const SORT_COLUMNS = {
    id: "id"
};

function toMop(row) {
    if (!row) return null;
    return {
        id: row.id,
        name: row.name,
        partyId: row.party_id,
        constituency: row.constituency,
        province: row.province,
        voteCount: row.vote_count
    };
}

function createMopsRepository(db) {
    const mops = {
        async create({ name, partyId, constituency, province, voteCount = 0 }) {
            const [row] = await db("mops")
                .insert({
                    name,
                    party_id: partyId,
                    constituency,
                    province,
                    vote_count: voteCount
                })
                .returning("*");
            return toMop(row);
        },

        async getById(id) {
            return toMop(await db("mops").where({ id }).first());
        },

        async lockById(id) {
            return toMop(await db("mops")
                .where({ id })
                .forUpdate()
                .first()
            );
        },

        async list({ partyId, constituency, province, page = 1, limit = 20, sort = "" } = {}) {
            const base = db("mops").modify(qb => {
                if (partyId !== undefined && partyId !== null)
                    qb.where("party_id", partyId);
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

            return { items: rows.map(toMop), total: Number(countRow?.count ?? 0) };
        }
    }

    return { mops };
}

module.exports = { createMopsRepository };