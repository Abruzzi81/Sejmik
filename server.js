const express = require("express");
const app = express();
app.listen(3003, () => {
    console.log("Server running on http://localhost:3003");
});

let membersOfParliment = [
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

app.get("/api/poslowie", (req, res) => {
    res.json(membersOfParliment);
});