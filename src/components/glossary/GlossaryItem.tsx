import { type ItemType, ItemTypeInfo } from '@shared/types/item';
import { VStack, Text, HStack } from '@chakra-ui/react';
import { Coin } from '@shared/components/Coin';
import { ItemIcon } from '@components/items/ItemIcon';
import { ItemContextMenu } from '@components/debug/item-context-menu/Menu';

interface GlossaryItemProps {
    item: Item;
}

type Item = {
    id: string;
    name: string;
    type: ItemType;
    price: number;
    description: string;
    icon: string;
};

export const GlossaryItem = ({ item }: GlossaryItemProps) => {
    return (
        <VStack>
            <ItemContextMenu itemId={item.id}>
                <ItemIcon itemId={item.id} description={item.description} src={item.icon} />
            </ItemContextMenu>
            <HStack>
                <Text>{item.name}</Text>
                <Text color={ItemTypeInfo[item.type].color}>({ItemTypeInfo[item.type].label})</Text>
            </HStack>
            <HStack>
                <Text userSelect="none">{item.price > 0 ? item.price : 'Не продается'}</Text>
                <Coin w={6} />
            </HStack>
        </VStack>
    );
};
