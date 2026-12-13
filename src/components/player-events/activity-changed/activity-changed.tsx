import { PlayerEventDispenser } from '@components/player-events/base';
import type { ReactNode } from 'react';
import { Text } from '@chakra-ui/react';

export class ActivityChanged extends PlayerEventDispenser {
    eventNode(payload: unknown): ReactNode {
        return <ActivityChangedItem payload={payload as Payload} />;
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
