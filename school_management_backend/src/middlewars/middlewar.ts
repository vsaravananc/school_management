import Joi, { type ObjectSchema } from "joi";
import type { NextFunction, Request, Response } from "express";

export const validate = (
  object: ObjectSchema<any> | null = null,
  type: string | null = "body",
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (object && type == "body") {
      const value = object.validate(req.body, {
        errors: { wrap: { label: false } },
      });
      if (!value.value || value.error instanceof Joi.ValidationError) {
        return res.status(422).json({
          succes: false,
          message: value.error?.message || "body is missing",
        });
      }
    } else if (object && type == "header") {
      // we will work on feature
    } else if (object && type == "query") {
      const value = object.validate(req.query, {
        errors: { wrap: { label: false } },
      });
      if (!value.value || value.error instanceof Joi.ValidationError) {
        return res.status(422).json({
          succes: false,
          message: value.error?.message,
        });
      }
    }
    next();
  };
};
