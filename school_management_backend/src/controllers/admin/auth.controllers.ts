import type { Request, Response, NextFunction } from "express";
import {
  loginServices,
  registerServices,
  fetchUserServices,
} from "../../services/admin/admin.services.ts";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, password } = req.body;
    const response = await registerServices(name, email, password);
    return res.status(201).json({
      success: true,
      message: response,
    });
  } catch (error) {
    return next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const userData = await loginServices(email, password);
    return res.status(200).json({
      success: true,
      message: "Successfully login.",
      data: userData,
    });
  } catch (error) {
    next(error);
  }
};

export const fetchUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const admin = await fetchUserServices(req.user.userId);
    res.status(200).json({
      success: true,
      message: "Successfully fetched user data",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};
