const { createApp } = require("./app");
const { createInMemoryRepositories } = require("./modules/MoP/MoP.repository.memory");

const repositories = createInMemoryRepositories({
    MoP_list: [
        {
            id: 1,
            name: "Jarosław Kaczyński",
            club: "PiS"
        },
        {
            id: 2,
            name: "Donald Tusk",
            club: "PO"
        },
        {
            id: 3,
            name: "Krzysztof Bosak",
            club: "Konfederacja"
        }
    ]
})

const app = createApp(repositories);

app.listen(3003, () => console.log("Server running on http://localhost:3003"));