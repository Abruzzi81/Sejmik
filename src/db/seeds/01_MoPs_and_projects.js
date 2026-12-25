
exports.seed = async function (knex) {
  await knex.raw('TRUNCATE "mops", parties RESTART IDENTITY CASCADE')

  await knex('mops').insert([
    { 
      name: "Jarosław Kaczyński",
      party: "Prawo i Sprawiedliwość",
      constituency: 11,
      province: "Wielkopolska",
      vote_count: 11
    },
    { 
      name: "Donald Tusk",
      party: "Koalicja Obywatelska",
      constituency: 21,
      province: "Mazowieckie",
      vote_count: 15
    },
    { 
      name: "Krzysztof Bosak",
      party: "Konfederacja",
      constituency: 33,
      province: "Pomorskie",
      vote_count: 25
    },
    { 
      name: "Sławomir Mentzen",
      party: "Konfederacja",
      constituency: 5,
      province: "Łódzkie",
      vote_count: 13
    }
  ]);


  await knex("parties").insert([
    {
      name: "Prawo i Sprawiedliwość",
      abbreviation: "PiS",
      leader: "Jarosław Kaczyński",
      status: "ACTIVE"
    },
    {
      name: "Koalicja Obywatelska",
      abbreviation: "PO",
      leader: "Donald Tusk",
      status: "ACTIVE"
    },
    {
      name: "Konfederacja",
      leader: "Krzysztof Bosak",
      status: "ACTIVE"
    },
  ]);

};
