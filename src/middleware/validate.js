const { ValidationError } = require("../errors/AppError");
function validate(schemas) {

    return (req, res, next) => {
        const validated = {};
        const allDetails = [];

        for (const part of ["params", "query", "body"]) {
            if (!schemas[part]) continue;

            const result = schemas[part].safeParse(req[part] ?? {});

            if (!result.success) {
                const details = result.error.issues.map(issue => ({
                    location: part,
                    field: issue.path.join("."),
                    message: issue.message
                }));
                allDetails.push(...details);
            } else {
                validated[part] = result.data;
            }
        }

        if (allDetails.length > 0) {
            return next(new ValidationError(allDetails));
        }

        req.validated = validated;
        return next();
    };
}

module.exports = validate;