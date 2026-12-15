import { useAppContext } from '@context/AppContext';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { queryKeys } from '@shared/query';
import type { RecordIdString } from '@shared/types/pocketbase';
import type { ActiveActorsList } from '@shared/query/requests';

type StreamStatusChangeData = { player_id: RecordIdString; status: boolean };

export const useStreamStatusChangeSubscription = () => {
    const { pb } = useAppContext();
    const queryClient = useQueryClient();

    useEffect(() => {
        let disposed = false;
        let unsubscribe: (() => void) | undefined;

        void pb.realtime
            .subscribe('stream_status_change', async (data: StreamStatusChangeData) => {
                if (disposed) return;

                queryClient.setQueryData<ActiveActorsList>(
                    queryKeys.activeActorsList,
                    oldActors => {
                        if (!oldActors) return oldActors;

                        return {
                            ...oldActors,
                            players: oldActors.players.map(player => {
                                if (player.id !== data.player_id) return player;

                                return { ...player, is_stream_live: data.status };
                            }),
                        };
                    },
                );
            })
            .then(callback => {
                if (disposed) {
                    void callback();
                } else {
                    unsubscribe = callback;
                }
            });

        return () => {
            disposed = true;
            void unsubscribe?.();
        };
    }, [pb, queryClient]);
};
