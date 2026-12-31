const request = require("supertest");

const db = require("../../src/db/knex");
const { createKnexUnitOfWork } = require("../../src/db/knexUnitOfWork");
const { createApp } = require("../../src/app");

const unitOfWork = createKnexUnitOfWork(db);

const app = createApp({
    runInTransaction: unitOfWork.runInTransaction
});

describe("Mops API - integration tests", () => {

    beforeAll(async () => {
        await db.migrate.latest;
    });

    beforeEach(async () => {
        await db("parties").del();
        await db("mops").del();
    });

    afterAll(async () => {
        await db.destroy();
    });


    describe("POST /api/mops", () => {
        test("Should create mop and add to database", async () => {
            // Arrange
            const input = {
                name: "Test mop",
                constituency: 41,
                province: "Far far away",
                voteCount: 10
            };

            // Act
            const result = await request(app)
                .post("/api/mops")
                .send(input);

            // Assert
            expect(result.status).toBe(201);
            expect(result.body).toEqual({
                id: expect.any(Number),
                name: input.name,
                partyId: null,
                constituency: input.constituency,
                province: input.province,
                voteCount: input.voteCount
            });

            const savedMop = await db("mops")
                .where({ name: input.name })
                .first();
            expect(savedMop).toBeDefined();
            expect(savedMop.id).toBe(result.body.id);
            expect(savedMop).toMatchObject({
                id: expect.any(Number),
                name: input.name,
                party_id: null,
                constituency: input.constituency,
                province: input.province,
                vote_count: input.voteCount
            })
        });

        test("Should return ValidationError because of wrong constituency", async () => {
            // Arrange
            const input = {
                name: "Test mop",
                constituency: 42,
                province: "Far far away",
                voteCount: 10
            };

            // Act
            const result = await request(app)
                .post("/api/mops")
                .send(input);

            expect(result.status).toBe(400);
        });
    });
});