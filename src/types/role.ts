export type RoleName = "admin" | "employee";

export interface Role {
    id: number;
    roleName: RoleName;
}