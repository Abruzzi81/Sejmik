function createInMemoryMoPRepository(seed = {}) {
    const state = {
        MoP_list: structuredClone(seed.MoP_list ?? [])
    };

    const MoPRepository = {
        async list() {
            return state.MoP_list;
        }
    };
    return { MoPRepository };
}

module.exports = { createInMemoryMoPRepository };