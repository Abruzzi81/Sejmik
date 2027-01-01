
exports.seed = async function (knex) {
  await knex.raw('TRUNCATE "mops", parties RESTART IDENTITY CASCADE')

  await knex("parties").insert([
    {
      name: "Prawo i Sprawiedliwość",
      abbreviation: "PiS",
      status: "ACTIVE"
    },
    {
      name: "Koalicja Obywatelska",
      abbreviation: "PO",
      status: "ACTIVE"
    },
    {
      name: "Konfederacja",
      status: "ACTIVE"
    },
  ]);

  await knex("mops").insert([
    {
      name: "Jarosław Kaczyński",
      party_id: 1,
      constituency: 11,
      province: "Wielkopolska",
      vote_count: 11
    },
    {
      name: "Donald Tusk",
      party_id: 2,
      constituency: 21,
      province: "Mazowieckie",
      vote_count: 15
    },
    {
      name: "Krzysztof Bosak",
      party_id: 3,
      constituency: 33,
      province: "Pomorskie",
      vote_count: 25
    },
    {
      name: "Sławomir Mentzen",
      party_id: 3,
      constituency: 5,
      province: "Łódzkie",
      vote_count: 13
    }
  ]);

  await knex("parties")
    .where({ id: 1 })
    .update({
      leader_id: 1
    });

  await knex("parties")
    .where({ id: 2 })
    .update({
      leader_id: 2
    });

  await knex("parties")
    .where({ id: 3 })
    .update({
      leader_id: 3
    });

};
