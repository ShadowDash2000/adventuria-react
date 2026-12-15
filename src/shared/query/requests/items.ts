import { queryOptions } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import type { RecordIdString } from '@shared/types/pocketbase';
import type { ItemType } from '@shared/types/item';

export type Item = {
    id: RecordIdString;
    type: ItemType;
    name: string;
    description: string;
    icon: string;
    price: number;
};

type GetGlossarySuccess = { success: true; data: Item[]; message?: string; error?: never };

type GetGlossaryError = { success: false; data: never; message: string; error: string };

type GetGlossaryResult = GetGlossarySuccess | GetGlossaryError;

const getGlossaryRequest = async () => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/glossary`, { method: 'GET' });

    return (await res.json()) as GetGlossaryResult;
};

export const getGlossaryQueryOptions = () =>
    queryOptions({
        queryKey: queryKeys.glossary,
        queryFn: async () => {
            const res = await getGlossaryRequest();

            if (!res.success) {
                throw new Error(res.message);
            }

            return res.data.map(item => ({
                ...item,
                icon: new URL(item.icon, import.meta.env.VITE_PB_URL).href,
            }));
        },
    });

type GetItemSuccess = { success: true; data: Item; message?: string; error?: never };

type GetItemError = { success: false; data: never; message: string; error: string };

type GetItemResult = GetItemSuccess | GetItemError;

const getItemRequest = async (id: string) => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/item/${id}`, { method: 'GET' });

    return (await res.json()) as GetItemResult;
};

export const getItemQueryOptions = (id: string) =>
    queryOptions({
        queryKey: queryKeys.item(id),
        queryFn: async () => {
            const res = await getItemRequest(id);

            if (!res.success) {
                throw new Error(res.message);
            }

            res.data.icon = new URL(res.data.icon, import.meta.env.VITE_PB_URL).href;

            return res.data;
        },
    });
