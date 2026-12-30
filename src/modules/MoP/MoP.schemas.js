const { z } = require("zod");

const idParams = z.object({
    id: z.coerce.number().int().positive()
});

const createMopBody = z.object({
    name: z.string().trim().min(3).max(100),
    partyId: z.coerce.number().int().positive().optional(),
    constituency: z.coerce.number().int().positive().max(41),
    province: z.string().trim().min(3).max(100),
    voteCount: z.coerce.number().int().nonnegative()
}).strict();

const listMopQuery = z.object({
    partyId: z.coerce.number().int().positive().optional(),
    constituency: z.coerce.number().int().positive().max(41).optional(),
    province: z.string().trim().min(3).max(100).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.enum(["id", "-id"]).default("id"),
    page: z.coerce.number().int().min(1).default(1)
});

module.exports = { idParams, createMopBody, listMopQuery };