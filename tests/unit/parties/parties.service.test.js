const { NotFoundError, ValidationError } = require("../../../src/errors/AppError");
const { createPartiesService } = require("../../../src/modules/parties/parties.service");

describe("PartiesService", () => {
    let service;
    let partiesRepository;
    let mopsRepository;
    let runInTransaction;

    beforeEach(() => {
        partiesRepository = {
            create: jest.fn(),
            getById: jest.fn(),
            lockById: jest.fn(),
            list: jest.fn(),
            updateStatus: jest.fn(),
            updateLeader: jest.fn()

        };

        mopsRepository = {
            lockById: jest.fn()
        };

        runInTransaction = jest.fn(async callback => {
            return callback({
                parties: partiesRepository,
                mops: mopsRepository
            });
        });

        service = createPartiesService({
            runInTransaction
        });
    });


    describe("getParty", () => {
        test("Should return party when it exists", async () => {
            // Arrange
            const party = {
                id: 1,
                name: "Test Party",
                status: "ACTIVE"
            };

            partiesRepository.getById.mockResolvedValue(party);

            // Act
            const result = await service.getParty(1);

            // Assert
            expect(result).toEqual(party);

            expect(partiesRepository.getById).toHaveBeenCalledWith(1);
        });

        test("Should throw error when party does not exists", async () => {
            // Arrange
            partiesRepository.getById.mockResolvedValue(null);

            // Act & Assert
            await expect(service.getParty(1)).rejects.toThrow(NotFoundError);
        });
    });

    describe("createParty", () => {
        test("Should create party", async () => {
            // Arrange
            const input = {
                name: "Test Party",
                abbreviation: "TP"
            };

            const createdParty = {
                id: 1,
                ...input,
                status: "ACTIVE"
            };

            partiesRepository.create.mockResolvedValue(createdParty);

            // Act
            const result = await service.createParty(input);

            // Assert
            expect(result).toEqual(createdParty);
            expect(partiesRepository.create).toHaveBeenCalledWith(input);
        });
    });

    describe("listParties", () => {
        test("Should return paginated parties with calculated metadata", async () => {
            // Arrange
            const query = { page: 2, limit: 5 };
            const items = [
                { id: 1, name: "Party 1" },
                { id: 2, name: "Party 2" }
            ]
            const total = 7;

            partiesRepository.list.mockResolvedValue({ items, total });

            // Act
            const result = await service.listParties(query);

            // Assert
            expect(result).toEqual({
                items,
                meta: {
                    page: 2,
                    limit: 5,
                    total: 7,
                    totalPages: 2
                }
            });
            expect(runInTransaction).toHaveBeenCalledTimes(1);
            expect(partiesRepository.list).toHaveBeenCalledWith(query);
        });

        test("Should return empty items and 0 totalPages when no parties exists", async () => {
            // Arrange
            const query = { page: 1, limit: 5 };
            const items = [];
            const total = 0;

            partiesRepository.list.mockResolvedValue({ items, total });

            // Act
            const result = await service.listParties(query);

            // Assert
            expect(result).toEqual({
                items,
                meta: {
                    page: 1,
                    limit: 5,
                    total: 0,
                    totalPages: 0
                }
            });
        });
    });

    describe("changeStatus", () => {
        test("Should change party status", async () => {
            // Arrange
            const party = {
                id: 1,
                name: "Test Party",
                status: "ACTIVE"
            };

            const updatedParty = {
                ...party,
                status: "INACTIVE"
            }

            partiesRepository.lockById.mockResolvedValue(party);
            partiesRepository.updateStatus.mockResolvedValue(updatedParty);

            // Act
            const result = await service.changeStatus(1, "INACTIVE");

            // Assert
            expect(result).toEqual(updatedParty);

            expect(partiesRepository.lockById)
                .toHaveBeenCalledWith(1);
            expect(partiesRepository.updateStatus)
                .toHaveBeenCalledWith(1, "INACTIVE");

        });

        test("Should throw error when party does not exists", async () => {
            // Arrange
            partiesRepository.lockById.mockResolvedValue(null);

            // Act & Assert
            await expect(service.changeStatus(1, "INACTIVE")).rejects.toThrow(NotFoundError);
            expect(partiesRepository.updateStatus)
                .not.toHaveBeenCalled();
        });
    });

    describe("changeLeader", () => {
        test("Should change party leader", async () => {
            // Arrange
            const party = {
                id: 1,
                name: "Test Party",
                leaderId: null,
                status: "ACTIVE"
            };

            const updatedParty = {
                ...party,
                leaderId: 1
            };

            const mop = {
                id: 1,
                name: "Member",
                partyId: 1,
                constituency: 1,
                province: "Prowincja",
                voteCount: 0
            };

            partiesRepository.getById.mockResolvedValue(party);
            mopsRepository.lockById.mockResolvedValue(mop);
            partiesRepository.updateLeader.mockResolvedValue(updatedParty);

            // Act
            const result = await service.changeLeader(1, 1);

            // Assert
            expect(result).toEqual(updatedParty);
            expect(partiesRepository.getById)
                .toHaveBeenCalledWith(1);
            expect(mopsRepository.lockById)
                .toHaveBeenCalledWith(1);
            expect(partiesRepository.updateLeader)
                .toHaveBeenCalledWith(1, 1);
        });

        test("Should throw error when party does not exists", async () => {
            // Arrange
            partiesRepository.getById.mockResolvedValue(null);

            // Act & Assert
            await expect(service.changeLeader(1, 1)).rejects.toThrow(NotFoundError);
            expect(partiesRepository.updateLeader)
                .not.toHaveBeenCalled();
        });

        test("Should throw error when mop does not exists", async () => {
            // Arrange
            const party = {
                id: 1,
                name: "Test Party",
                leaderId: null,
                status: "ACTIVE"
            };

            partiesRepository.getById.mockResolvedValue(party);
            mopsRepository.lockById.mockResolvedValue(null);

            // Act & Assert
            await expect(service.changeLeader(1, 1)).rejects.toThrow(NotFoundError);
            expect(partiesRepository.updateLeader)
                .not.toHaveBeenCalled();
        });

        test("Should throw error when mop is not a member of the party", async () => {
            // Arrange
            const party = {
                id: 1,
                name: "Test Party",
                leaderId: null,
                status: "ACTIVE"
            };

            const mop = {
                id: 1,
                name: "Member",
                partyId: 2,
                constituency: 1,
                province: "Prowincja",
                voteCount: 0
            };

            partiesRepository.getById.mockResolvedValue(party);
            mopsRepository.lockById.mockResolvedValue(mop);

            // Act & Assert
            await expect(service.changeLeader(1, 1)).rejects.toThrow(ValidationError);
            expect(partiesRepository.updateLeader)
                .not.toHaveBeenCalled();
        });
    });
})