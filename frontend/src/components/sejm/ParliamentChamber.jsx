
function ParliamentChamber({
    mops,
    parties,
    selectedMopId,
    onSelectMop
}) {
    const colors = [
        "#2563eb",
        "#f97316",
        "#e11d48",
        "#eab308",
        "#9333ea",
        "#94a3b8"
    ];

    const getPartyColor = (partyId) => {
        if (partyId === null || partyId === undefined) {
            return "#94a3b8";
        }

        const partyIndex = parties.findIndex(
            party => party.id === partyId
        );

        return partyIndex === -1
            ? "#94a3b8"
            : colors[partyIndex % colors.length];
    };

    // Liczba miejsc w kolejnych rzędach
    const seatsPerRow = [
        28, 32, 36, 40, 44,
        48, 52, 56, 60, 64
    ];

    const centerX = 400;
    const centerY = 570;

    // Generowanie pozycji wszystkich 460 miejsc
    const seatPositions = [];

    seatsPerRow.forEach((seatCount, rowIndex) => {
        const radiusX = 130 + rowIndex * 25;
        const radiusY = 100 + rowIndex * 20;

        for (let i = 0; i < seatCount; i++) {
            const angle =
                Math.PI +
                (Math.PI * i) / (seatCount - 1);

            seatPositions.push({
                x: centerX + radiusX * Math.cos(angle),
                y: centerY + radiusY * Math.sin(angle)
            });
        }
    });

    // Rozmieszczenie posłów na całej sali
    const getMopPosition = (index) => {
        if (mops.length <= 1) {
            return seatPositions[0];
        }

        const positionIndex = Math.round(
            index *
            (seatPositions.length - 1) /
            (mops.length - 1)
        );

        return seatPositions[positionIndex];
    };

    return (
        <div className="chamber-container">
            <svg
                viewBox="0 250 800 350"
                className="chamber-svg"
                role="group"
                aria-label="Wizualizacja miejsc posłów w sali sejmowej"
            >
                {/* Obrys sali */}
                <path
                    d="M 45 570 A 355 280 0 0 1 755 570 Z"
                    fill="#17213c"
                    stroke="#334155"
                    strokeWidth="2"
                />

                {/* Wszystkie miejsca w sali */}
                {seatPositions.map((position, index) => (
                    <circle
                        key={`empty-${index}`}
                        cx={position.x}
                        cy={position.y}
                        r="5"
                        fill="#334155"
                        stroke="#17213c"
                        strokeWidth="1"
                    />
                ))}

                {/* Posłowie */}
                {mops.map((mop, index) => {
                    const position = getMopPosition(index);
                    const isSelected = mop.id === selectedMopId;

                    return (
                        <circle
                            key={mop.id}
                            cx={position.x}
                            cy={position.y}
                            r={isSelected ? 8 : 6}
                            fill={getPartyColor(mop.partyId)}
                            stroke={
                                isSelected
                                    ? "#ffffff"
                                    : "#0b1124"
                            }
                            strokeWidth={isSelected ? 2 : 1}
                            className="chamber-seat"
                            role="button"
                            tabIndex={0}
                            aria-label={mop.name}
                            onClick={() => onSelectMop(mop)}
                            onKeyDown={event => {
                                if (
                                    event.key === "Enter" ||
                                    event.key === " "
                                ) {
                                    event.preventDefault();
                                    onSelectMop(mop);
                                }
                            }}
                        />
                    );
                })}
            </svg>
        </div>
    );
}

export default ParliamentChamber;
