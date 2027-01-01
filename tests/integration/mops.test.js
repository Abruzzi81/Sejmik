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
        await db.migrate.latest();
    });

    beforeEach(async () => {
        await db.raw(`
        TRUNCATE TABLE parties, mops
        RESTART IDENTITY CASCADE
        `);
    });

    afterAll(async () => {
        await db.raw(`
        TRUNCATE TABLE parties, mops
        RESTART IDENTITY CASCADE
        `);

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

            // Assert
            expect(result.status).toBe(400);
            expect(result.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        field: "constituency"
                    })
                ])
            );
        });

        test("Should return ValidationErrors because of wrong input", async () => {
            // Arrange
            // Wrong name, voteCount
            const input = {
                name: "",
                constituency: 42,
                province: "Far far away",
                voteCount: -10
            };

            // Act
            const result = await request(app)
                .post("/api/mops")
                .send(input);

            // Assert
            expect(result.status).toBe(400);
            expect(result.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        field: "voteCount"
                    }),
                    expect.objectContaining({
                        field: "name" 
                    })
                ])
            );
        });

        test("Should return NotFound error because party do not exist", async () => {
            // Arrange
            const input = {
                name: "Test mop",
                partyId: 9999,
                constituency: 41,
                province: "Far far away",
                voteCount: 10
            };

            // Act
            const result = await request(app)
                .post("/api/mops")
                .send(input);

            // Assert
            console.log(result.body);
            expect(result.status).toBe(404);
            expect(result.body.error).toMatchObject({
                code: "NOT_FOUND",
                message: "Party not found"
            })
        });
    });

    describe("GET /api/mops/:id", () => {
        test("Should return mop by id", async () => {
            // Arrange
            const input = {
                name: "Test mop",
                constituency: 41,
                province: "Far far away",
                voteCount: 10
            }
            const createMopResult = await request(app)
                .post("/api/mops")
                .send(input);

            expect(createMopResult.status).toBe(201);
            const mopId = createMopResult.body.id;

            // Act
            const result = await request(app)
                .get(`/api/mops/${mopId}`);

            // Assert
            expect(result.status).toBe(200);
            expect(result.body).toEqual({
                id: mopId,
                name: input.name,
                partyId: null,
                constituency: input.constituency,
                province: input.province,
                voteCount: input.voteCount
            });
        });

        test("Should return NotFound error when mop do not exist", async () => {
            // Act
            const result = await request(app)
                .get(`/api/mops/9999`);

            // Assert
            expect(result.status).toBe(404);
        });

        test("Should return BadRequest for invalid ID", async () => {
            // Act
            const response = await request(app)
                .get("/api/mops/abc");

            // Assert
            expect(response.status).toBe(400);
        });
    });

    describe("GET /api/parties", () => {
        test("Should return list of mops", async () => {
            // Arrange
            const createResponse1 = await request(app)
                .post("/api/mops")
                .send({
                    name: "Mop 1",
                    constituency: 41,
                    province: "Far far away",
                    voteCount: 10
                });
            const createResponse2 = await request(app)
                .post("/api/mops")
                .send({
                    name: "Mop 2",
                    constituency: 41,
                    province: "Far far away",
                    voteCount: 10
                });

            expect(createResponse1.status).toBe(201);
            expect(createResponse2.status).toBe(201);

            // Act
            const response = await request(app)
                .get("/api/mops");

            // Assert
            expect(response.status).toBe(200);

            expect(response.body.data).toHaveLength(2);
            expect(response.body.data).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        name: "Mop 1"
                    }),
                    expect.objectContaining({
                        name: "Mop 2"
                    })
                ])
            );
            expect(response.body.meta.total).toBe(2);
        });

        test("Should return empty list", async () => {
            // Act
            const response = await request(app).get("/api/mops");

            // Assert
            expect(response.status).toBe(200);
            expect(response.body.data).toHaveLength(0);
            expect(response.body.meta.total).toBe(0);
        });
    });
});