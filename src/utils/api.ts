import axios from 'axios';

import { BASE_URL } from './apiEndPoint';

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const getBreweries = async (page: number, perPage?: number) => {
    try {
        const params: Record<string, string | number> = { page };
        if (perPage != null) params.per_page = perPage;

        const res = await api.get('', { params });
        return res.data;
    } catch (err: any) {
        const msg =
            err?.response?.data && typeof err.response.data === 'string'
                ? err.response.data
                : err?.message ?? 'Failed to fetch breweries';
        throw new Error(`Failed to fetch breweries: ${msg}`);
    }
};
