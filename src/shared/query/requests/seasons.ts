import { queryOptions } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import { pbCollections, seasonsSchema } from '@shared/pbSchema';
import type { SeasonRecord } from '@shared/types/season';
import type PocketBase from 'pocketbase';

export const seasonsQueryOptions = (pb: PocketBase) =>
    queryOptions({
        queryKey: queryKeys.seasons,
        queryFn: () =>
            pb
                .collection(pbCollections.seasons)
                .getFullList<SeasonRecord>({ sort: `-${seasonsSchema.seasonDateStart}` }),
    });
