function toMopResponse(MoP) {
    return {
        id: MoP.id,
        name: MoP.name,
        party: MoP.party,
        constituency: MoP.constituency,
        province: MoP.province,
        voteCount: MoP.voteCount
    };
}
module.exports = { toMopResponse };