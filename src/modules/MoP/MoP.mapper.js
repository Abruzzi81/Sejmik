function toMopResponse(Mop) {
    return {
        id: Mop.id,
        name: Mop.name,
        partyId: Mop.partyId,
        constituency: Mop.constituency,
        province: Mop.province,
        voteCount: Mop.voteCount
    };
}
module.exports = { toMopResponse };