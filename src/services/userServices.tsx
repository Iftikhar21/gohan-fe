import api from '../api/api';

export const userService = {
    getProfile: async (): Promise<any> => {
        const response = await api.get('/auth/me');
        return response.data;
    }
};