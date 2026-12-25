function createInMemoryMoPRepository(seed = {}) {
    const state = {
        MoP_list: structuredClone(seed.MoP_list ?? [])
    };

    const numericIds = state.MoP_list
        .map(m => Number(m?.id))
        .filter(id => Number.isInteger(id) && id > 0);
    let nextMoPId = (numericIds.length ? Math.max(...numericIds) : 0) + 1;


    const MoPRepository = {

        async create(data) {
            const MoP = {
                id: nextMoPId++,
                name: data.name,
                party: data.party,
                constituency: data.constituency,
                province: data.province,
                voteCount: data.voteCount
            };
            state.MoP_list.push(MoP);

            return MoP;
        },

        async getById(id) {
            const MoP = state.MoP_list.find(m => m.id === id);
            return MoP ? structuredClone(MoP) : null;
        },

        async list({ party, constituency, province }) {
            const filtered = state.MoP_list.filter(m =>
                (party === undefined || m.party === party) &&
                (constituency === undefined || m.constituency === constituency) &&
                (province === undefined || m.province === province)
            );
            return structuredClone(filtered);
        },
    };

    const repositories = { MoPRepository };

    return { repositories, runInTransaction: fn => fn(repositories) };
}

module.exports = { createInMemoryMoPRepository };