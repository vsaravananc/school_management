export class UserModel {
  public readonly userId: number;
  public readonly userRole: string;
  public readonly userIsActive: boolean;
  public readonly userPasswordHash: string | null;
  public readonly userName : string | null;
  public readonly userEmail : string | null;
  public readonly createdAt : string | null;

  constructor(
    user_id: number,
    user_role: string,
    user_is_active: boolean,
    user_name : string | null,
    user_password_hash: string | null,
    user_email: string | null,
    created_at: string | null,
  ) {
    this.userId = user_id;
    this.userRole = user_role;
    this.userIsActive = user_is_active;
    this.userName = user_name;
    this.userPasswordHash = user_password_hash;
    this.userEmail = user_email;
    this.createdAt = created_at;
  }
}
