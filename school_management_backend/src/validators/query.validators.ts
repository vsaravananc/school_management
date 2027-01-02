
import Joi from "joi";

export const studenQueryValidator = Joi.object({
    page: Joi.number().optional().label('Page'),
    limit: Joi.number().min(1).max(50).optional().label('Limit'),
    search: Joi.string().optional().label('Search')
});

