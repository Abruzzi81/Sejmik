function toMoPResponse(MoP) {
    return {
        id: MoP.id,
        name: MoP.name,
        club: MoP.club
    };
}
module.exports = { toMoPResponse };