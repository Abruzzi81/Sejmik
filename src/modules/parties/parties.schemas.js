const { z } = require("zod");

const statusSchema = z.enum(['ACTIVE', 'INACTIVE', 'UNKNOWN']);

const idParams = z.object({
    id: z.coerce.number().int().positive()
});

const createPartyBody = z.object({
    name: z.string().trim().min(3).max(100),
    abbreviation: z.string().trim().min(2).max(45).optional(),
    status: statusSchema.default('ACTIVE')
}).strict();

const listPartiesQuery = z.object({
    status: statusSchema.optional()
})

const changeStatusBody = z.object({
    status: statusSchema
}).strict();

const changeLeaderBody = z.object({
    leaderId: z.coerce.number().int().positive()
})

module.exports = { 
    idParams, 
    statusSchema, 
    createPartyBody, 
    listPartiesQuery, 
    changeStatusBody,
    changeLeaderBody
};