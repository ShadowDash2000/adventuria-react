import { ItemTypeInfo } from '@shared/types/item';
import type { RecordIdString } from '@shared/types/pocketbase';
import { Dialog, Flex, HStack, Image, Spinner, Text } from '@chakra-ui/react';
import { Coin } from '@shared/components/Coin';
import parse from 'html-react-parser';
import { useQuery } from '@tanstack/react-query';
import { getItemQueryOptions } from '@shared/query/requests/items';

interface ItemDetailsContentProps {
    itemId: RecordIdString;
}

export const ItemDetailsContent = ({ itemId }: ItemDetailsContentProps) => {
    const item = useQuery({ ...getItemQueryOptions(itemId), refetchOnWindowFocus: false });

    if (item.isPending) {
        return (
            <Flex justify="center" p={6}>
                <Spinner />
            </Flex>
        );
    }

    if (item.isError) {
        return <Text>Error: {item.error.message}</Text>;
    }

    return (
        <>
            <Dialog.Header>
                <Dialog.Title>
                    <Text>{item.data.name}</Text>
                    <Text color={ItemTypeInfo[item.data.type].color}>
                        ({ItemTypeInfo[item.data.type].label})
                    </Text>
                </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body display="flex" flexDir="column" alignItems="center" gap={4}>
                <Image src={item.data.icon} width="100%" height="100%" />
                <HStack>
                    <Text userSelect="none">
                        {item.data.price > 0 ? item.data.price : 'Не продается'}
                    </Text>
                    <Coin w={6} />
                </HStack>
                <Text>{parse(item.data.description)}</Text>
            </Dialog.Body>
        </>
    );
};
