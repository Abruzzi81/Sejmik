import { useEffect, useState } from "react";
import { getMops } from "../services/api";

function MopsPage() {
    const [mops, setMops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getMops()
            .then(data => setMops(data.data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading mops...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <main>
            <h1>Members of Parliament</h1>

            {mops.map(mop => (
                <p key={mop.id}>{mop.name}</p>
            ))}
        </main>
    );
}

export default MopsPage;