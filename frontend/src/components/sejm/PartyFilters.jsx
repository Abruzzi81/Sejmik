function PartyFilters({ parties, selectedPartyId, onSelect }) {
    return (
        <div className="party-filters">
            <button
                className={selectedPartyId === null ? "active" : ""}
                onClick={() => onSelect(null)}
            >
                Wszystkie
            </button>

            {parties.map(party => (
                <button
                    key={party.id}
                    className={
                        selectedPartyId === party.id ? "active" : ""
                    }
                    onClick={() => onSelect(party.id)}
                >
                    {party.name}
                </button>
            ))}
        </div>
    );
}

export default PartyFilters;