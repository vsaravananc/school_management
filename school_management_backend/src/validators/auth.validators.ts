import joi from 'joi';

export const registerValidation = joi.object({
    name: joi.string().required().min(3).label('Name'),
    email: joi.string().email().required().label('Email'),
    password: joi.string().required().min(8).label('Password')
});