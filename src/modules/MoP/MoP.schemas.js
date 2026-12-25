const { z } = require("zod");

const idParams = z.object({
    id: z.coerce.number().int().positive()
});

const createMoPBody = z.object({
    name: z.string().trim().min(3).max(100),
    party: z.string().trim().min(2).max(100),
    constituency: z.number().int().positive().max(41),
    province: z.string().trim().min(3).max(100),
    voteCount: z.number().int().nonnegative()
}).strict();

const listMoPQuery = z.object({
    party: z.string().trim().min(3).max(100).optional(),
    constituency: z.coerce.number().int().positive().max(41).optional(),
    province: z.string().trim().min(3).max(100).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.enum(["id", "-id"]).default("id"),
    page: z.coerce.number().int().min(1).default(1)
});

module.exports = { idParams, createMoPBody, listMoPQuery };