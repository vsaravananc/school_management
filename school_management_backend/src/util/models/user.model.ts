export class UserModel {
    public readonly userId: number;
    public readonly userRole: string;
    public readonly userIsActive: boolean;
    public readonly userPasswordHash: string;

    constructor(user_id: number, user_role: string, user_is_active: boolean, user_password_hash: string) {
        this.userId = user_id;
        this.userRole = user_role;
        this.userIsActive = user_is_active;
        this.userPasswordHash = user_password_hash;
    }
}