function PartyStatistics({ parties, mops }) {
    return (
        <div className="party-statistics">
            {parties.map(party => {
                const count = mops.filter(
                    mop => mop.partyId === party.id
                ).length;

                const percentage = mops.length
                    ? (count / mops.length) * 100
                    : 0;

                return (
                    <article className="party-card" key={party.id}>
                        <h3>{party.name}</h3>

                        <strong>{count}</strong>

                        <p>{percentage.toFixed(1)}%</p>

                        <div className="stat-bar">
                            <div
                                className="stat-bar-fill"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export default PartyStatistics;