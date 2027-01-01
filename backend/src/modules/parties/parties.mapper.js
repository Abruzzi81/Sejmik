function toPartyResponse(party) {
    return {
        id: party.id,
        name: party.name,
        abbreviation: party.abbreviation,
        leaderId: party.leaderId,
        status: party.status
    };
}
module.exports = { toPartyResponse };