import * as Joi from "joi";

export const JoiValidationSchema = Joi.object({
    MONGO_DB: Joi.string().required().label('MongoDB URL'),
    PORT: Joi.number().required().label('Port'),
    DEFAULT_LIMIT: Joi.number().required().label('Default Limit'),
});