function createInMemoryPartyRepository(seed = {}) {
    const state = {
        parties: structuredClone(seed.parties ?? [])
    };

    const numericIds = state.parties
        .map(p => Number(p?.id))
        .filter(id => Number.isInteger(id) && id > 0);
    let nextPartyId = (numericIds.length ? Math.max(...numericIds) : 0) + 1;
    
    const partiesRepository = {

        async create(data) {
            const party = {
                id: nextPartyId++,
                name: data.name,
                abbreviation: data.abbreviation,
                leader: data.leader,
                status: data.status ?? "ACTIVE"
            };

            state.parties.push(party);

            return structuredClone(party);
        },

        async findById(id) {
            const party = state.parties.find(p => p.id === id) ?? null;
            return party ? structuredClone(party) : null;
        },

        async list({ status } = {}) {
            const filtered = state.parties.filter(p =>
                (status === undefined || p.status === status)
            );
            return structuredClone(filtered);
        },

        async updateStatus(id, status) {
            const party = state.parties.find(p => p.id === id);
            if (!party) return null;

            party.status = status;

            return structuredClone(party);
        }
    };

    return { partiesRepository };
}

module.exports = { createInMemoryPartyRepository };