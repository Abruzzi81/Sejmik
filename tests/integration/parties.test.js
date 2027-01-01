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
        await db("mops").del();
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

    describe("GET /api/parties", () => {
        test("Should return list of parties", async () => {
            // Arrange
            const createResponse1 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });
            const createResponse2 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 2"
                });

            expect(createResponse1.status).toBe(201);
            expect(createResponse2.status).toBe(201);

            // Act
            const response = await request(app)
                .get("/api/parties");

            // Assert
            expect(response.status).toBe(200);
            expect(response.body.items).toHaveLength(2);
            expect(response.body.items).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        name: "Party 1"
                    }),
                    expect.objectContaining({
                        name: "Party 2"
                    })
                ])
            );
            expect(response.body.meta.total).toBe(2);
        });

        test("Should return only parties with status ACTIVE", async () => {
            // Arrange
            const createResponse1 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });
            const createResponse2 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 2"
                });
            const createResponse3 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 2",
                    status: "INACTIVE"
                });

            expect(createResponse1.status).toBe(201);
            expect(createResponse2.status).toBe(201);
            expect(createResponse3.status).toBe(201);

            // Act
            const response = await request(app)
                .get("/api/parties?status=ACTIVE");

            // Assert
            expect(response.status).toBe(200);
            expect(response.body.data).toHaveLength(2);
            expect(response.body.data.every(
                party => party.status === "ACTIVE"
            )).toBe(true);
        });

        test("Should return empty list", async () => {
            // Act
            const response = await request(app).get("/api/parties");

            // Assert
            expect(response.status).toBe(200);
            expect(response.body.data).toHaveLength(0);
            expect(response.body.meta.total).toBe(0);
        });
    });

    describe("PATCH /api/parties/:id/status", () => {
        test("Should change status from ACTIVE to INACTIVE", async () => {
            // Arrange
            const createResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Test Party",
                    status: "ACTIVE"
                });

            expect(createResponse.status).toBe(201);
            const partyId = createResponse.body.id;

            // Act
            const response = await request(app)
                .patch(`/api/parties/${partyId}/status`)
                .send({
                    status: "INACTIVE"
                });

            // Assert
            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: partyId,
                name: "Test Party",
                abbreviation: null,
                leaderId: null,
                status: "INACTIVE"
            });

            const savedParty = await db("parties")
                .where({ id: partyId })
                .first();

            expect(savedParty.status).toBe("INACTIVE")
        });

        test("Should return ValidationError because of wrong status", async () => {
            // Arrange
            const createResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Test Party",
                    status: "ACTIVE"
                });

            expect(createResponse.status).toBe(201);
            const partyId = createResponse.body.id;

            // Act
            const response = await request(app)
                .patch(`/api/parties/${partyId}/status`)
                .send({
                    status: "ERROR"
                });

            // Assert
            expect(response.status).toBe(400);
            expect(response.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        "field": "status"
                    })
                ])
            );

            const getResponse = await request(app)
                .get(`/api/parties/${partyId}`);

            expect(getResponse.body.status).toBe("ACTIVE");
        });

        test("Should return NotFound error", async () => {
            // Act
            const response = await request(app)
                .patch(`/api/parties/9999/status`)
                .send({
                    status: "ACTIVE"
                });

            // Assert
            expect(response.status).toBe(404);
            expect(response.body.error.message).toEqual("Party not found");
        });
    });

    describe("PATCH /api/parties/:id/leader", () => {
        test("Should change leader_id and return changed party", async () => {
            // Arrange
            const createPartyResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });

            const partyId = createPartyResponse.body.id;
            expect(createPartyResponse.status).toBe(201);
            expect(createPartyResponse.body.leaderId).toBe(null);

            const createMopResponse = await request(app)
                .post("/api/mops")
                .send({
                    name: "Member",
                    partyId: partyId,
                    constituency: 1,
                    province: "Province",
                    voteCount: 1
                });

            expect(createMopResponse.status).toBe(201);
            const mopId = createMopResponse.body.id;

            // Act
            const response = await request(app)
                .patch(`/api/parties/${partyId}/leader`)
                .send({
                    leaderId: mopId
                });

            // Assert
            expect(response.status).toBe(200);
            expect(response.body.leaderId).toBe(mopId);

            const savedParty = await db("parties")
                .where({ id: partyId })
                .first();
            expect(savedParty.leader_id).toBe(mopId);
        });

        test("Should return ValidationError because of wrong leader_id type", async () => {
            // Arrange
            const createPartyResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });

            const partyId = createPartyResponse.body.id;
            expect(createPartyResponse.status).toBe(201);
            expect(createPartyResponse.body.leaderId).toBe(null);

            // Act
            const response = await request(app)
                .patch(`/api/parties/${partyId}/leader`)
                .send({
                    leaderId: "ERROR"
                });

            // Assert
            expect(response.status).toBe(400);
            expect(response.body.error.details).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        "field": "leaderId"
                    })
                ])
            );

            const getResponse = await request(app)
                .get(`/api/parties/${partyId}`);

            expect(getResponse.body.leaderId).toBe(null);
        });

        test("Should return NotFound error because party does not exist", async () => {
            const createPartyResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });

            const partyId = createPartyResponse.body.id;
            expect(createPartyResponse.status).toBe(201);
            expect(createPartyResponse.body.leaderId).toBe(null);

            const createMopResponse = await request(app)
                .post("/api/mops")
                .send({
                    name: "Member",
                    partyId: partyId,
                    constituency: 1,
                    province: "Province",
                    voteCount: 1
                });

            expect(createMopResponse.status).toBe(201);
            const mopId = createMopResponse.body.id;

            // Act
            const response = await request(app)
                .patch(`/api/parties/9999/leader`)
                .send({
                    leaderId: mopId
                });

            // Assert
            expect(response.status).toBe(404);
            expect(response.body.error.message).toEqual("Party not found");
        });

        test("Should return NotFound error because mop does not exist", async () => {
            const createPartyResponse = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });

            expect(createPartyResponse.status).toBe(201);
            expect(createPartyResponse.body.leaderId).toBe(null);
            const partyId = createPartyResponse.body.id;

            // Act
            const response = await request(app)
                .patch(`/api/parties/${partyId}/leader`)
                .send({
                    leaderId: 1
                });

            // Assert
            expect(response.status).toBe(404);
            expect(response.body.error.message).toEqual("MoP not found");

            const getResponse = await request(app)
                .get(`/api/parties/${partyId}`);

            expect(getResponse.body.leaderId).toBe(null);
        });

        test("Should return ValidationError because mop is not a member of party", async () => {
            const createPartyResponse1 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 1"
                });

            const createPartyResponse2 = await request(app)
                .post("/api/parties")
                .send({
                    name: "Party 2"
                });

            const party1Id = createPartyResponse1.body.id;
            const party2Id = createPartyResponse2.body.id;

            const createMopResponse = await request(app)
                .post("/api/mops")
                .send({
                    name: "Member",
                    partyId: party1Id,
                    constituency: 1,
                    province: "Province",
                    voteCount: 1
                });

            expect(createMopResponse.status).toBe(201);
            expect(createMopResponse.body.partyId).toBe(party1Id);
            const mopId = createMopResponse.body.id;

            expect(createPartyResponse1.status).toBe(201);
            expect(createPartyResponse1.body.leaderId).toBe(null);
            expect(createPartyResponse2.status).toBe(201);

            // Act
            const response = await request(app)
                .patch(`/api/parties/${party2Id}/leader`)
                .send({
                    leaderId: mopId
                });

            // Assert
            expect(response.status).toBe(400);
            expect(response.body.error.details)
                .toEqual("Chosen mop is not a member of party Party 2");

            const getResponse = await request(app)
                .get(`/api/parties/${party2Id}`);

            expect(getResponse.body.leaderId).toBe(null);
        });
    });
});