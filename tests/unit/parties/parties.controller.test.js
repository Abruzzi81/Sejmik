const { createPartiesController } = require("../../../src/modules/parties/parties.controller");

describe("PartiesController", () => {
    let controller;
    let partiesService;
    let req;
    let res;

    const party = {
        id: 1,
        name: "Test Party",
        abbreviation: "TP",
        leaderId: 10,
        status: "ACTIVE"
    };

    beforeEach(() => {
        partiesService = {
            createParty: jest.fn(),
            getParty: jest.fn(),
            listParties: jest.fn(),
            changeStatus: jest.fn(),
            changeLeader: jest.fn()
        };

        controller = createPartiesController(partiesService);

        req = {
            validated: {
                body: {},
                params: {},
                query: {}
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            location: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
    });

    describe("create", () => {
        test("Should create party and return 201", async () => {
            // Arrange
            req.validated.body = {
                name: "Test Party",
                abbreviation: "TP"
            };

            partiesService.createParty.mockResolvedValue(party);

            // Act
            await controller.create(req, res);

            // Assert
            expect(partiesService.createParty).toHaveBeenCalledWith(req.validated.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.location).toHaveBeenCalledWith("/api/parties/1");
            expect(res.json)
                .toHaveBeenCalledWith({
                    id: 1,
                    name: "Test Party",
                    abbreviation: "TP",
                    leaderId: 10,
                    status: "ACTIVE"
                });
        });
    });

    describe("getById", () => {
        test("Should return party by id", async () => {
            // Arrange
            req.validated.params.id = 1;

            partiesService.getParty.mockResolvedValue(party);

            // Act
            await controller.getById(req, res);

            // Assert
            expect(partiesService.getParty).toHaveBeenCalledWith(1);
            expect(res.json).toHaveBeenCalledWith({
                id: 1,
                name: "Test Party",
                abbreviation: "TP",
                leaderId: 10,
                status: "ACTIVE"
            });
        });
    });

    describe("list", () => {
        test("Should return list of parties with meta", async () => {
            // Arrange
            const parties = {
                items: [party],
                meta: {
                    page: 1,
                    limit: 10,
                    total: 1,
                    totalPages: 1
                }
            };
            req.validated.query = {
                status: "ACTIVE"
            }

            partiesService.listParties.mockResolvedValue(parties);

            // ACT
            await controller.list(req, res);

            // ASSERT
            expect(partiesService.listParties).toHaveBeenCalledWith(req.validated.query);
            expect(res.json).toHaveBeenCalledWith({
                data: [party],
                meta: parties.meta
            });
        });
    });
});