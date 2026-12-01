import { useQuery } from '@tanstack/react-query';
import { useAppContext } from '@context/AppContext';
import { queryKeys } from '@shared/query';
import { Box, HStack, Image, Spinner, Text } from '@chakra-ui/react';
import { PartialRefillButton } from '@components/actions/refill-energy/PartialRefillButton';
import { FullRefillButton } from '@components/actions/refill-energy/FullRefillButton';
import ShopImage from '@public/shop.gif';

export const Content = () => {
    const { pb } = useAppContext();

    const refillEnergyView = useQuery({
        queryFn: async () => {
            const res = await getRefillEnergyView(pb.authStore.token);

            if (!res.success) {
                throw new Error(res.message);
            }

            return res.data;
        },
        queryKey: [...queryKeys.refillEnergyView],
        refetchOnWindowFocus: false,
    });

    if (refillEnergyView.isPending) {
        return <Spinner />;
    }

    if (refillEnergyView.isError) {
        return <Text color="red.500">{refillEnergyView.error.message}</Text>;
    }

    return (
        <Box position="relative" w="70vw">
            <Image
                src={ShopImage}
                position="absolute"
                draggable={false}
                w="full"
                userSelect="none"
            />
            <HStack w="full" position="absolute" justify="center" pt="45%">
                <PartialRefillButton
                    amount={refillEnergyView.data.partial_refill_amount}
                    price={refillEnergyView.data.partial_refill_price}
                />
                <FullRefillButton price={refillEnergyView.data.full_refill_price} />
            </HStack>
        </Box>
    );
};

type RefillEnergyViewData = {
    partial_refill_amount: number;
    partial_refill_price: number;
    full_refill_price: number;
};

type RefillEnergyViewSuccess = {
    success: true;
    data: RefillEnergyViewData;
    message?: string;
    error?: never;
};

type RefillEnergyViewError = { success: false; data: never; message: string; error: never };

type RefillEnergyViewResult = RefillEnergyViewSuccess | RefillEnergyViewError;

const getRefillEnergyView = async (authToken: string) => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/action-view?action=refill_energy`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${authToken}` },
    });

    return (await res.json()) as RefillEnergyViewResult;
};
