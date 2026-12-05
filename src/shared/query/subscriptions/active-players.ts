import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAppContext } from '@context/AppContext';
import { queryKeys } from '@shared/query';
import { ActorKind } from '@shared/types/actor';
import type { RecordIdString } from '@shared/types/pocketbase';
import type { ActiveActor, ActivePlayerActor } from '@shared/query/requests';

type NewPlayerData = {
    id: RecordIdString;
    name: string;
    avatar: string;
    color: string;
    current_world: RecordIdString;
    cells_passed: number;
};

export const useActivePlayersSubscription = () => {
    const { pb } = useAppContext();
    const queryClient = useQueryClient();

    useEffect(() => {
        let disposed = false;
        let unsubscribe: (() => void) | undefined;

        void pb.realtime
            .subscribe('new_player', async (data: NewPlayerData) => {
                if (disposed) return;

                await queryClient.invalidateQueries({ queryKey: queryKeys.activeActorsList });

                queryClient.setQueryData<ActiveActor[]>(queryKeys.activeActors, oldActors => {
                    if (oldActors?.some(actor => actor.id === data.id)) {
                        return oldActors;
                    }

                    const newPlayer: ActivePlayerActor = {
                        id: data.id,
                        kind: ActorKind.Player,
                        updated: new Date().toISOString(),
                        name: data.name,
                        avatar: new URL(data.avatar, import.meta.env.VITE_PB_URL).href,
                        color: data.color,
                        current_world: data.current_world,
                        cells_passed: data.cells_passed,
                    };

                    return oldActors ? [...oldActors, newPlayer] : [newPlayer];
                });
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
