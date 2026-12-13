import { For } from '@chakra-ui/react';
import { ItemIcon } from '@components/items/ItemIcon';
import type { RecordIdString } from '@shared/types/pocketbase';

interface UsedItemsProps {
    items: Item[];
}

type Item = { id: RecordIdString; name: string; description: string; icon: string };

export const UsedItems = ({ items }: UsedItemsProps) => {
    return (
        <For each={items}>
            {(item, index) => (
                <ItemIcon
                    itemId={item.id}
                    description={item.description}
                    src={item.icon}
                    key={index}
                    w={14}
                    h={14}
                />
            )}
        </For>
    );
};
