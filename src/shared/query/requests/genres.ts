import { queryOptions } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import type { RecordIdString } from '@shared/types/pocketbase';

export type Genre = { id: RecordIdString; name: string };

type GetGenresSuccess = { success: true; data: Genre[]; message?: string; error?: never };

type GetGenresError = { success: false; data: never; message: string; error: string };

type GetGenresResult = GetGenresSuccess | GetGenresError;

const getGenresRequest = async (name?: string) => {
    const params = new URLSearchParams();

    if (name) {
        params.set('q', name);
    }

    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/genres?${params.toString()}`, {
        method: 'GET',
    });

    return (await res.json()) as GetGenresResult;
};

export const getGenresQueryOptions = (name?: string) =>
    queryOptions({
        queryKey: [...queryKeys.genres, name],
        queryFn: async () => {
            const res = await getGenresRequest(name);

            if (!res.success) {
                throw new Error(res.message);
            }

            return res.data;
        },
    });
