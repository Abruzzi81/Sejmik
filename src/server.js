const { createApp } = require("./app");
const { createInMemoryMoPRepository } = require("./modules/MoP/MoP.repository.memory");
const { createInMemoryPartyRepository } = require("./modules/parties/parties.reopository.memory")

const { MoPRepository } = createInMemoryMoPRepository({
    MoP_list: [
        {
            id: 1,
            name: "Jarosław Kaczyński",
            party: "PiS",
            constituency: 1,
            province: "Małopolska",
            voteCount: 50
        },
        {
            id: 2,
            name: "Donald Tusk",
            party: "PO",
            constituency: 14,
            province: "Wielkopolska",
            voteCount: 40
        },
        {
            id: 3,
            name: "Krzysztof Bosak",
            party: "Konfederacja",
            constituency: 22,
            province: "Śląsk",
            voteCount: 77
        }
    ]
});

const { partiesRepository } = createInMemoryPartyRepository({
    parties: [
        {
            id: 1,
            name: "Prawo i Sprawiedliwość",
            abbreviation: "PiS",
            leader: "Jarosław Kaczyński",
            status: 'ACTIVE'
        },
        {
            id: 2,
            name: "Platforma Obywatelska",
            abbreviation: "PO",
            leader: "Donald Tusk",
            status: 'ACTIVE'
        },
        {
            id: 3,
            name: "Konfederacja",
            leader: "Krzysztof Bosak",
            status: 'ACTIVE'
        }
    ]
});

const app = createApp({ MoPRepository, partiesRepository });

app.listen(process.env.PORT || 3000, () => console.log("Server running on http://localhost:3003"));