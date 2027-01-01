import { useEffect, useMemo, useState } from "react";

import { getMops } from "../services/mopsService";
import { getParties } from "../services/partiesService";

import PartyFilters from "../components/sejm/PartyFilters";
import PartyStatistics from "../components/sejm/PartyStatistics";

import ParliamentChamber from "../components/sejm/ParliamentChamber";

function SejmPage() {
    const [mops, setMops] = useState([]);
    const [parties, setParties] = useState([]);

    const [selectedPartyId, setSelectedPartyId] = useState(null);
    const [selectedMop, setSelectedMop] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [mopsResult, partiesResult] = await Promise.all([
                    getMops(),
                    getParties()
                ]);

                setMops(mopsResult.data);
                setParties(partiesResult.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    const filteredMops = useMemo(() => {
        if (selectedPartyId === null) {
            return mops;
        }

        return mops.filter(
            mop => mop.partyId === selectedPartyId
        );
    }, [mops, selectedPartyId]);

    if (loading) {
        return <p>Ładowanie danych...</p>;
    }

    if (error) {
        return <p>Błąd: {error}</p>;
    }

    return (
        <section className="sejm-page">
            <h2>Sejm</h2>

            <PartyFilters
                parties={parties}
                selectedPartyId={selectedPartyId}
                onSelect={setSelectedPartyId}
            />

            <ParliamentChamber
                mops={filteredMops}
                parties={parties}
                selectedMopId={selectedMop?.id}
                onSelectMop={setSelectedMop}
            />

            <PartyStatistics
                parties={parties}
                mops={mops}
            />

            <p>
                Wyświetlanych posłów: {filteredMops.length}
            </p>
        </section>
    );
}

export default SejmPage;