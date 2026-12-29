const request = require("supertest");

const db = require("../../src/db/knex");
const { createKnexUnitOfWork } = require("../../src/db/knexUnitOfWork");
const { createApp } = require("../../src/app");

const unitOfWork = createKnexUnitOfWork(db);

const app = createApp({
    runInTransaction: unitOfWork.runInTransaction
});


describe("Parties API - integration tests", () => {

    beforeAll(async () => {
        await db.migrate.latest();
    });

    beforeEach(async () => {
        await db("parties").del();
    });

    afterAll(async () => {
        await db.destroy();
    })


    describe("POST /api/parties", () => {
        test("Should create a party and save it in database", async () => {
            // Arrange
            const input = {
                name: "Test Party",
                abbreviation: "TP"
            };

            // Act
            const response = await request(app)
                .post("/api/parties")
                .send(input);

            // Assert
            expect(response.status).toBe(201);
            expect(response.body).toEqual({
                id: expect.any(Number),
                name: input.name,
                abbreviation: input.abbreviation,
                leaderId: null,
                status: "ACTIVE"
            });

            const savedParty = await db("parties")
                .where({ abbreviation: input.abbreviation })
                .first();

            expect(savedParty).toBeDefined();
            expect(savedParty.name).toBe(input.name);
        });

        test("Should not create a party because of wrong data type", async () => {
            // Arrange
            const input = {
                name: 1,
                abbreviation: "TP"
            };

            // Act
            const response = await request(app)
                .post("/api/parties")
                .send(input);

            // Assert
            expect(response.status).toBe(400);
            expect(response.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        field: "name"
                    })
                ])
            );
        });

        test("Should not create a party because of wrong status", async () => {
            // Arrange
            const input = {
                name: "Test Party",
                status: "ERROR"
            };

            // Act
            const response = await request(app)
                .post("/api/parties")
                .send(input);

            // Assert
            expect(response.status).toBe(400);
            expect(response.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        field: "status"
                    })
                ])
            );
        })
    });

    describe("GET /api/parties/:id", () => {
        test("Should return party by id", async () => {
            // Arrange
            const createResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Test Party"
                });

            expect(createResponse.status).toBe(201);

            const partyId = createResponse.body.id;

            // Act
            const response = await request(app)
                .get(`/api/parties/${partyId}`);

            // Assert
            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: partyId,
                name: "Test Party",
                abbreviation: null,
                leaderId: null,
                status: "ACTIVE"
            });

        });

        test("Should return NotFound", async () => {
            // Act
            const response = await request(app)
                .get("/api/get/99999");

            // Assert
            expect(response.status).toBe(404);

        });

        test("Should return BadRequeest for invalid ID", async () => {
            // Act
            const response = await request(app)
                .get("/api/parties/abc");

            // Assert
            expect(response.status).toBe(400);
        })
    });
});