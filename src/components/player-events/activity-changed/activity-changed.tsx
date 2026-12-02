import { PlayerEventDispenser } from '@components/player-events/base';
import type { PlayerEventRecord } from '@shared/types/player_event';
import type { ReactNode } from 'react';
import { Text } from '@chakra-ui/react';

export class ActivityChanged extends PlayerEventDispenser {
    eventNode(playerEvent: PlayerEventRecord): ReactNode {
        const payload = playerEvent.payload as Payload;

        return <ActivityChangedItem payload={payload} />;
    }
}

type Payload = { name_from: string; name_to: string };

const ActivityChangedItem = ({ payload }: { payload: Payload }) => {
    return (
        <Text>
            Активность изменена {payload.name_from} {'->'} {payload.name_to}
        </Text>
    );
};
