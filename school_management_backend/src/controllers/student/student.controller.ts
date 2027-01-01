import type { Request, Response, NextFunction } from "express";
import {
    registerServices,
    fetchListOfStudentServices
} from "../../services/student/student.services.ts";


export const registerController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, email, password } = req.body;
        const response = await registerServices(name, email, password);
        res.status(201).json({
            'success': true,
            'message': response
        })
    } catch (error) {
        next(error);
    }
}

export const fetchListOfStudentController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const listOfStudents = await fetchListOfStudentServices();
        res.status(200).json({
            'success': 'true',
            'message': 'Successfully fetched the list of students',
            'data': listOfStudents
        });
    } catch (error) {
        next(error);
    }
}
