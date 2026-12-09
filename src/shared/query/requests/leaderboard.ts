import { queryOptions } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import type { RecordIdString } from '@shared/types/pocketbase';

export type PlayerLeaderboard = {
    id: RecordIdString;
    name: string;
    avatar: string;
    color: string;
    is_stream_live: boolean;
    points: number;
    games_completed: number;
    rerolls: number;
    drops: number;
    cells_passed: number;
    drops_in_a_row: number;
};

type LeaderboardSuccess = {
    success: true;
    data: PlayerLeaderboard[];
    message?: string;
    error?: never;
};

type LeaderboardError = { success: false; data: never; message: string; error: string };

type LeaderboardResult = LeaderboardSuccess | LeaderboardError;

const getLeaderboard = async (seasonId: string, limit?: number) => {
    const res = await fetch(
        `${import.meta.env.VITE_PB_URL}/api/leaderboard?seasonId=${seasonId}${limit ? `&limit=${limit}` : ''}`,
        { method: 'GET' },
    );

    return (await res.json()) as LeaderboardResult;
};

export const leaderboardQueryOptions = (seasonId: string, limit?: number) =>
    queryOptions({
        queryKey: queryKeys.leaderboard(seasonId, limit),
        queryFn: async () => {
            const res = await getLeaderboard(seasonId, limit);

            if (!res.success) {
                throw new Error(res.message);
            }

            res.data = res.data.map(player => ({
                ...player,
                avatar: new URL(player.avatar, import.meta.env.VITE_PB_URL).href,
            }));

            return res.data;
        },
    });
