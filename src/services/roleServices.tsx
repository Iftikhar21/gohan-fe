import api from "../api/api";
import type { Role, CreateRoleDTO, UpdateRoleDTO } from "../types/role";

export const roleServices = {
    getAllRole: async (): Promise<Role[]> => {
        const response = await api.get('/roles');
        return response.data.data;
    },

    getRoleById: async (roleId: number): Promise<Role> => {
        const response = await api.get(`/roles/${roleId}`);
        return response.data.data;
    },

    createRole: async (roleName: string): Promise<Role> => {
        const dto: CreateRoleDTO = { roleName };
        const response = await api.post('/roles', dto);
        return response.data.data; // API harus mengembalikan Role (dengan id)
    },

    updateRole: async (roleId: number, roleName: string): Promise<Role> => {
        const dto: UpdateRoleDTO = { roleName };
        const response = await api.put(`/roles/${roleId}`, dto);
        return response.data.data; // API harus mengembalikan Role (dengan id)
    },

    deleteRole: async (roleId: number): Promise<void> => {
        await api.delete(`/roles/${roleId}`);
    },
}