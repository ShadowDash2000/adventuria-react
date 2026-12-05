import { useEffect } from 'react';
import { useAppContext } from '@context/AppContext';
import { notify } from '@shared/hook/useToastBlock';
import { Text, Span } from '@chakra-ui/react';
import { type ItemType, ItemTypeInfo } from '@shared/types/item';

type ItemReceivedData = { name: string; type: ItemType };

export const useItemReceivedSubscription = () => {
    const { pb, isAuth, gameState, isGameStateSuccess } = useAppContext();

    useEffect(() => {
        if (!isAuth || !isGameStateSuccess) return;

        let disposed = false;
        let unsubscribe: (() => void) | undefined;

        pb.realtime
            .subscribe(`item_received#${gameState.id}`, async (data: ItemReceivedData) => {
                notify({
                    type: 'info',
                    title: 'Получен предмет',
                    description: (
                        <Text>
                            Получен предмет{' '}
                            <Span color={ItemTypeInfo[data.type].color}>{data.name}</Span>.
                        </Text>
                    ),
                    closable: true,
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
            unsubscribe?.();
        };
    }, [pb, isAuth, isGameStateSuccess, isAuth && isGameStateSuccess ? gameState.id : null]);
};
