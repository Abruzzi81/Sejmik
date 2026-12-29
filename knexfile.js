try {
    if (!process.env.DATABASE_URL) {
        process.loadEnvFile('config/.env.local');
    }
} catch {
    // Brak .env.local jest OK, jeśli zmienne są już w środowisku
}

module.exports = {
    client: "pg",
    connection: process.env.DATABASE_URL,
    migrations: { directory: "./src/db/migrations" },
    seeds: { directory: "./src/db/seeds" }
};