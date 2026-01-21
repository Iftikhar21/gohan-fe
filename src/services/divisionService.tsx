import api from "../api/api";
import type { CreateDivisionDTO, Division, UpdateDivisionDTO } from "../types/division";

export const divisionServices = {
    getAllDivision: async (): Promise<Division[]> => {
        const response = await api.get('/divisions');
        return response.data.data;
    },
    getDivisionById: async (divisionId: number): Promise<Division> => {
        const response = await api.get(`/divisions/${divisionId}`);
        return response.data.data;
    },
    createDivision: async (divisionName: string): Promise<Division> => {
        const dto: CreateDivisionDTO = { divisionName };
        const response = await api.post('/divisions', dto);
        return response.data.data;
    },
    updateDivision: async (divisionId: number, divisionName: string): Promise<Division> => {
        const dto: UpdateDivisionDTO = { divisionName };
        const response = await api.put(`/divisions/${divisionId}`, dto);
        return response.data.data;
    },
    deleteDivision: async (divisionId: number): Promise<void> => {
        const response = await api.delete(`/divisions/${divisionId}`);
        return response.data.data;
    },
}