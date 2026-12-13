import { type InfiniteData, infiniteQueryOptions } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import type { IsoDateString, RecordIdString } from '@shared/types/pocketbase';
import type { ActivityType } from '@shared/types/activity';

export type Action = {
    id: RecordIdString;
    created: IsoDateString;
    status: string;
    cells_passed: number;
    player: Player;
    cell: Cell;
    activity?: Activity;
    review?: Review;
    events: PlayerEvent[];
    used_items: Item[];
};

export type Player = { id: RecordIdString; name: string; avatar: string; color: string };

export type Cell = { id: RecordIdString; name: string };

export type Activity = {
    id: RecordIdString;
    type: ActivityType;
    name: string;
    slug: string;
    cover: string;
    cover_alt: string;
    campaign_time: number;
    igdb_id: string;
    steam_id: number;
    hltb_id: number;
};

export type Review = { comment: string; score: number };

export type PlayerEvent = {
    id: RecordIdString;
    created: IsoDateString;
    type: string;
    payload: string;
};

export type Item = { id: RecordIdString; name: string; description: string; icon: string };

export type ActionResult = { actions: Action[]; has_more: boolean; count: number };

type ActionsSuccess = { success: true; data: ActionResult; message?: string; error?: never };

type ActionsError = { success: false; data: never; message: string; error: string };

type ActionsResult = ActionsSuccess | ActionsError;

export type Filter = {
    actionPlayerId?: string;
    actionStatuses?: string[];
    cellTypes?: string[];
    actionCreatedFrom?: IsoDateString;
    actionCreatedTo?: IsoDateString;
};

export type Cursor = { created: IsoDateString; id: RecordIdString };

const getActiveActorsRequest = async (filter: Filter, cursor: Cursor | null, perPage: number) => {
    const params = new URLSearchParams();
    params.set('limit', perPage.toString());

    if (filter.actionPlayerId) {
        params.set('action_player_id', filter.actionPlayerId);
    }

    if (filter.actionStatuses) {
        params.set('action_statuses', filter.actionStatuses.join(','));
    }

    if (filter.cellTypes) {
        params.set('cell_types', filter.cellTypes.join(','));
    }

    if (filter.actionCreatedFrom) {
        params.set('action_created_from', new Date(filter.actionCreatedFrom).toISOString());
    }

    if (filter.actionCreatedTo) {
        params.set('action_created_to', new Date(filter.actionCreatedTo).toISOString());
    }

    if (cursor) {
        params.set('cursor_created', cursor.created);
        params.set('cursor_id', cursor.id);
    }

    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/actions?${params.toString()}`, {
        method: 'GET',
    });

    return (await res.json()) as ActionsResult;
};

export const actionsInfiniteQueryOptions = (filter: Filter, perPage: number) =>
    infiniteQueryOptions<
        ActionResult,
        Error,
        InfiniteData<ActionResult, Cursor | null>,
        readonly [string, Filter, number],
        Cursor | null
    >({
        queryKey: [...queryKeys.actions, filter, perPage],
        queryFn: async ({ pageParam }) => {
            const result = await getActiveActorsRequest(filter, pageParam, perPage);

            if (!result.success) {
                throw new Error(result.message);
            }

            result.data.actions = result.data.actions.map(action => ({
                ...action,
                player: {
                    ...action.player,
                    avatar: new URL(action.player.avatar, import.meta.env.VITE_PB_URL).href,
                },
                activity: action.activity && {
                    ...action.activity,
                    cover_alt: new URL(action.activity.cover_alt, import.meta.env.VITE_PB_URL).href,
                },
                used_items: action.used_items.map(item => ({
                    ...item,
                    icon: new URL(item.icon, import.meta.env.VITE_PB_URL).href,
                })),
            }));

            return result.data;
        },
        initialPageParam: null,
        getNextPageParam: (lastPage, _allPages, _lastPageParam) => {
            if (!lastPage.has_more) return null;

            const lastAction = lastPage.actions.at(-1);
            if (!lastAction) {
                return null;
            }

            return { created: lastAction.created, id: lastAction.id };
        },
    });
