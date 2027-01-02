import { AppError } from "../../config/error.ts";
import { fetchListOfStuden, findStudentByEmail, insertStudent } from "../../database/student/student.database.ts"
import { hashPassword } from "../../util/password.bcrypt.ts";

export const registerServices = async (
    name: string,
    email: string,
    password: string
) => {
    let trimEmail = email.toLowerCase().trim();
    const student_exists = await findStudentByEmail(trimEmail);

    if (student_exists) {
        throw new AppError("User already exist", 409);
    }

    const hash_password = await hashPassword(password);
    const student = await insertStudent(name, trimEmail, hash_password);
    if (student.rowCount == null || student.rowCount === 0) {
        throw new AppError("Unable to create a account", 500);
    }
    return "Successfully added the user";
}

export const fetchListOfStudentServices = async (
    page: number,
    limit: number,
    search: string
) => {
    const offset = (page - 1) * limit;
    const listOfStudents = await fetchListOfStuden(
        limit, offset, search
    );
    if( !listOfStudents.rowCount || listOfStudents.rowCount < 1){
        return [];
    }
    return listOfStudents.rows
}
