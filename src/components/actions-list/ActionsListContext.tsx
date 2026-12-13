import { createContext, useContext, type ReactNode, useState } from 'react';
import { Flex, type FlexProps, Spinner, Text } from '@chakra-ui/react';
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useAppContext } from '@context/AppContext';
import { seasonsQueryOptions } from '@shared/query/requests/seasons';
import type { ClientResponseError } from 'pocketbase';
import type { SeasonRecord } from '@shared/types/season';
import {
    type ActionResult,
    actionsInfiniteQueryOptions,
    type Filter,
} from '@shared/query/requests/actions';

interface ActionsListProviderProps extends FlexProps {
    children: ReactNode;
    playerId?: string;
    perPage?: number;
}

interface ActionsListContextValue {
    setQueryFilter: (queryFilter: Filter) => void;
    seasonsList: SeasonRecord[];
    pages: ActionResult[];
    error: Error | null;
    isPending: boolean;
    isError: boolean;
    isFetching: boolean;
    isFetchingNextPage: boolean;
    totalItems: number;
    refetch: () => void;
    fetchNextPage: () => Promise<void>;
}

const ActionsListContext = createContext<ActionsListContextValue | null>(null);

export const useActionsListContext = () => {
    const context = useContext(ActionsListContext);
    if (!context) throw new Error('useActionsListContext must be used inside ActionsListProvider');
    return context;
};

export const ActionsListProvider = ({
    children,
    playerId,
    perPage = 10,
    ...rest
}: ActionsListProviderProps) => {
    const { pb } = useAppContext();
    const [queryFilter, setQueryFilter] = useState<Filter>({});
    const [filtersReady, setFiltersReady] = useState(false);

    const actions = useInfiniteQuery({
        ...actionsInfiniteQueryOptions({ ...queryFilter, actionPlayerId: playerId }, perPage),
        enabled: filtersReady,
        placeholderData: keepPreviousData,
        gcTime: 0,
        refetchOnWindowFocus: false,
    });

    const seasons = useQuery({ ...seasonsQueryOptions(pb), refetchOnWindowFocus: false });

    if (seasons.isPending) {
        return (
            <Flex h={48} justify="center" {...rest}>
                <Spinner />
            </Flex>
        );
    }

    if (seasons.isError) {
        const e = seasons.error as ClientResponseError;
        return (
            <Flex h={48} justify="center" {...rest}>
                <Text>{e.message}</Text>
            </Flex>
        );
    }

    return (
        <ActionsListContext.Provider
            value={{
                setQueryFilter: filter => {
                    setQueryFilter(filter);
                    setFiltersReady(true);
                },
                seasonsList: seasons.data,
                pages: actions.data?.pages ?? [],
                error: actions.error,
                isPending: actions.isPending,
                isError: actions.isError,
                isFetching: actions.isFetching,
                isFetchingNextPage: actions.isFetchingNextPage,
                totalItems: actions.data?.pages[0]?.count ?? 0,
                refetch: () => void actions.refetch(),
                fetchNextPage: async () => {
                    if (actions.hasNextPage && !actions.isFetching) await actions.fetchNextPage();
                },
            }}
        >
            <Flex direction="column" gap={4} align="center" {...rest}>
                {children}
            </Flex>
        </ActionsListContext.Provider>
    );
};
