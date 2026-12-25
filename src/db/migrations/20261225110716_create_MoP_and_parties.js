
exports.up = async function (knex) {
    await knex.schema.createTable("mops", table => {
        table.increments("id").primary();
        table.string("name", 100).notNullable();
        table.string("party", 100).notNullable();
        table.integer("constituency").notNullable();
        table.string("province", 100).notNullable();
        table.integer("vote_count").notNullable().defaultTo(0);

        table.index(["party", "constituency", "province"]);
    });


    await knex.schema.createTable("parties", table => {
        table.increments("id").primary();
        table.string("name", 100).notNullable();
        table.string("abbreviation", 45);
        table.string("leader", 100).notNullable();
        table.string("status", 20).notNullable().defaultTo("ACTIVE");

        table.index(["status"]);
    });


    await knex.raw(`
            ALTER TABLE parties
            ADD CONSTRAINT parties_status_check
            CHECK (status IN ('ACTIVE', 'INACTIVE', 'UNKNOWN'))
    `);
}


exports.down = async function (knex) {
    await knex.schema.dropTableIfExists("MoPs");
    await knex.schema.dropTableIfExists("parties");
};
