const db = require("./db/knex");
const { createApp } = require("./app");

const { createKnexUnitOfWork } = require("./db/knexUnitOfWork");

const unitOfWork = createKnexUnitOfWork(db);

const app = createApp({
    runInTransaction: unitOfWork.runInTransaction
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));