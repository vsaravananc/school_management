import joi from 'joi';

const emailSchema = joi.string().email().required().label('Email');
const passwordSchema = joi.string().required().min(8).label('Password');

export const registerValidation = joi.object({
    name: joi.string().required().min(3).label('Name'),
    email: emailSchema,
    password: passwordSchema
});

export const loginValidator = joi.object({
    email: emailSchema,
    password: passwordSchema,
});