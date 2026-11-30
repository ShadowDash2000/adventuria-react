import { useAppAuthContext } from '@context/AppContext';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@shared/query';
import { Box, For, Grid, GridItem, Image, Spinner, Text, VStack } from '@chakra-ui/react';
import { Item } from '@components/actions/buy/Item';
import { RefreshShopButton } from './RefreshShopButton';
import { MotionBox } from '@shared/components/MotionBox';
import type { RecordIdString } from '@shared/types/pocketbase';
import ShopImage from '@public/shop.gif';
import CasinoImage from '@public/shop-casino.png';

const bgImage: Record<string, string> = { buffet: ShopImage, casino: CasinoImage };

export const Content = () => {
    const { pb } = useAppAuthContext();

    const shopView = useQuery({
        queryFn: async () => {
            const res = await getBuyView(pb.authStore.token);

            if (!res.success) {
                throw new Error(res.message);
            }

            res.data.items = res.data.items.map(item => ({
                ...item,
                icon: new URL(item.icon, import.meta.env.VITE_PB_URL).href,
            }));

            return res.data;
        },
        queryKey: [...queryKeys.shopView],
        refetchOnWindowFocus: false,
    });

    if (shopView.isPending) {
        return <Spinner />;
    }

    if (shopView.isError) {
        return <Text color="red.500">{shopView.error.message}</Text>;
    }

    const shopImage = bgImage[shopView.data.shop_theme] || ShopImage;

    return (
        <Box position="relative" w="70vw">
            <Image
                src={shopImage}
                position="absolute"
                draggable={false}
                w="full"
                userSelect="none"
            />
            <VStack position="absolute" w="full" pr="20%" pt="8%" gapY={24}>
                <Grid templateColumns="repeat(3, 1fr)" w="full" gapX={4} userSelect="none">
                    <For each={shopView.data.items}>
                        {(item, index) => (
                            <GridItem key={`${item.id}_${index}`}>
                                <Item item={item} imageHeight="11vw" />
                            </GridItem>
                        )}
                    </For>
                </Grid>
                <MotionBox whileHover={{ scale: 1.1 }}>
                    <RefreshShopButton />
                </MotionBox>
            </VStack>
        </Box>
    );
};

export type ItemView = {
    id: RecordIdString;
    name: string;
    description: string;
    icon: string;
    price: number;
};

type GetBuyViewData = { shop_type: string; shop_theme: string; items: ItemView[] };

type GetBuyViewSuccess = { success: true; data: GetBuyViewData; message?: string; error?: never };

type GetBuyViewError = { success: false; data: never; message: string; error: never };

type GetBuyViewResult = GetBuyViewSuccess | GetBuyViewError;

const getBuyView = async (authToken: string) => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/action-view?action=buy`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${authToken}` },
    });

    return (await res.json()) as GetBuyViewResult;
};
