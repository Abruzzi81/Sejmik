function toPartyResponse(party) {
    return {
        id: party.id,
        name: party.name,
        abbreviation: party.abbreviation,
        leader: party.leader,
        status: party.status
    };
}
module.exports = { toPartyResponse };