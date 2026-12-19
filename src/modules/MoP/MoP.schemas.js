const { z } = require("zod");

const idParams = z.object({
    id: z.coerce.number().int().positive()
});

const listMoPQuery = z.object({

})

module.exports = { idParams, listMoPQuery };