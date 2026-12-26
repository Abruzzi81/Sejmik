
exports.up = async function (knex) {

    await knex.schema.createTable("parties", table => {
        table.increments("id").primary();
        table.string("name", 100).notNullable();
        table.string("abbreviation", 45);
        table.integer("leader_id").nullable();
        table.string("status", 20).notNullable().defaultTo("ACTIVE");

        table.index(["status"]);
    });

    await knex.schema.createTable("mops", table => {
        table.increments("id").primary();
        table.string("name", 100).notNullable();
        table.integer("party_id")
            .references("id")
            .inTable("parties")
            .onDelete("SET NULL")
            .onUpdate("CASCADE");
        table.integer("constituency").notNullable();
        table.string("province", 100).notNullable();
        table.integer("vote_count").notNullable().defaultTo(0);

        table.index(["party_id", "constituency", "province"]);
    });

    await knex.schema.alterTable("parties", table => {
        table.foreign("leader_id")
            .references("id")
            .inTable("mops")
            .onDelete("SET NULL")
            .onUpdate("CASCADE")
    });


    await knex.raw(`
            ALTER TABLE parties
            ADD CONSTRAINT parties_status_check
            CHECK (status IN ('ACTIVE', 'INACTIVE', 'UNKNOWN'))
    `);
}


exports.down = async function (knex) {

    await knex.schema.alterTable("parties", table => {
        table.dropForeign("leader_id");
    });

    await knex.schema.alterTable("mops", table => {
        table.dropForeign("party_id");
    });

    await knex.schema.dropTableIfExists("parties");
    await knex.schema.dropTableIfExists("mops");

};
