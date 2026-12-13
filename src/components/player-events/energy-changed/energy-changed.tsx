import { PlayerEventDispenser } from '@components/player-events/base';
import type { ReactNode } from 'react';
import { Text } from '@chakra-ui/react';

export class EnergyChanged extends PlayerEventDispenser {
    eventNode(payload: unknown): ReactNode {
        return <EnergyChangedItem payload={payload as Payload} />;
    }
}

export const sources = {
    daily_reward: { label: 'Ежедневная награда' },
    activity_done: { label: 'Завершение' },
    activity_drop: { label: 'Дроп' },
    energy_refill: { label: 'Заправка' },
};

type Payload = { amount: number; source?: keyof typeof sources };

const EnergyChangedItem = ({ payload }: { payload: Payload }) => {
    const sourceLabel =
        payload.source && sources[payload.source] ? sources[payload.source].label : '';

    return (
        <Text>
            Очки энергии — {payload.amount >= 0 ? '+' : ''}
            {payload.amount}
            {sourceLabel && ` (${sourceLabel})`}
        </Text>
    );
};
