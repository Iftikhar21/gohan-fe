export type RoleName = string;
export interface Role {
    id: number;
    roleName: RoleName;
}

export interface CreateRoleDTO {
    roleName: RoleName;
}

export interface UpdateRoleDTO {
    roleName: RoleName;
}