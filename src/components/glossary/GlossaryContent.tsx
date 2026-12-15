import { useQuery } from '@tanstack/react-query';
import { For, Grid, GridItem, type GridProps, Spinner, Text } from '@chakra-ui/react';
import { GlossaryItem } from './GlossaryItem';
import { getGlossaryQueryOptions } from '@shared/query/requests/items';

export const GlossaryContent = ({ ...props }: GridProps) => {
    const items = useQuery({ ...getGlossaryQueryOptions(), refetchOnWindowFocus: false });

    if (items.isPending) {
        return <Spinner />;
    }

    if (items.isError) {
        return <Text>Error: {items.error.message}</Text>;
    }

    return (
        <Grid {...props}>
            <For each={items.data}>
                {item => (
                    <GridItem key={item.id}>
                        <GlossaryItem item={item} />
                    </GridItem>
                )}
            </For>
        </Grid>
    );
};
