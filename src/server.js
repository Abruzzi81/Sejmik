const db = require("./db/knex");
const { createApp } = require("./app");

const { createKnexUnitOfWork } = require("./modules/MoP/MoP.repository.knex");

const { createInMemoryPartyRepository } = require("./modules/parties/parties.repository.memory")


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

const app = createApp(createKnexUnitOfWork(db));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));