import { useEffect } from 'react';
import { useRollWheelStore } from '@components/wheels/useRollWheelStore';
import { useRollDiceStore } from '@components/dices/useRollDiceStore';
import { toaster } from '@ui/toaster';

export const useToastBlock = () => {
    useEffect(() => {
        const sync = () => {
            const wheel = useRollWheelStore.getState();
            const dice = useRollDiceStore.getState();

            setToastBlocking(wheel.isSpinning || dice.isRolling);
        };

        const unsubscribeWheel = useRollWheelStore.subscribe(sync);
        const unsubscribeDice = useRollDiceStore.subscribe(sync);

        sync();

        return () => {
            unsubscribeWheel();
            unsubscribeDice();
        };
    }, []);
};

type ToastOptions = Parameters<typeof toaster.create>[0];

let blocked = false;
const queue: ToastOptions[] = [];

export const notify = (options: ToastOptions) => {
    if (blocked) {
        queue.push(options);
        return;
    }

    toaster.create(options);
};

export const setToastBlocking = (value: boolean) => {
    if (blocked === value) return;

    blocked = value;

    if (blocked) return;

    for (const options of queue.splice(0)) {
        toaster.create(options);
    }
};
