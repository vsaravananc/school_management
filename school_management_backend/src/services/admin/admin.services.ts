import { AppError } from "../../config/error.ts";
import { findAdminByEmail } from "../../database/admin/admin.database.ts"


export const registerServices = async (
    name: string,
    email: string,
    password: string
) => {
    const haveAdmin = await findAdminByEmail(email);
    if (haveAdmin != null && haveAdmin > 0) {
        throw new AppError("User already exist", 409)
    }
    return "Successfully added the user";
}

