const { z } = require("zod");

const idParams = z.object({
    id: z.coerce.number().int().positive()
});

const createMoPBody = z.object({
    name: z.string().trim().min(3).max(100),
    party: z.string().trim().min(3).max(100),
    constituency: z.number().int().positive().max(41),
    province: z.string().trim().min(3).max(100),
    voteCount: z.number().int().positive()
}).strict();

const listMoPQuery = z.object({
    party: z.string().trim().min(3).max(100).optional(),
    constituency: z.number().int().positive().max(41).optional(),
    province: z.string().trim().min(3).max(100).optional()
})

module.exports = { idParams, createMoPBody, listMoPQuery };