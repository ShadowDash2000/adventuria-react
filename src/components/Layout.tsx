import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from './Header';
import { Box, Flex } from '@chakra-ui/react';
import { Toaster } from '@ui/toaster';
import { type Theme, useSettingsStore } from '@components/settings/useSettingsStore';
import { type ReactNode } from 'react';
import { ItemDetailsDialog } from '@components/items/ItemDetailsDialog';
import { useToastBlock } from '@shared/hook/useToastBlock';
import { useWheelChange } from '@shared/query/subscriptions/wheel-change';
import { useEnergyChange } from '@shared/query/subscriptions/energy-change';
import { useBalanceChange } from '@shared/query/subscriptions/balance-change';
import { useActivePlayersSubscription } from '@shared/query/subscriptions/active-players';
import { useItemReceivedSubscription } from '@shared/query/subscriptions/item-received';
import { useStreamStatusChangeSubscription } from '@shared/query/subscriptions/stream-status-change';

const themes: Record<Theme, ReactNode | null> = {
    disabled: null,
    white: (
        <Box
            zIndex={-100}
            position="fixed"
            top={0}
            left={0}
            w="full"
            h="full"
            pointerEvents="none"
            opacity={0.2}
            bgColor="white"
            WebkitMaskImage='url("/games.svg")'
            WebkitMaskSize="450px auto"
        />
    ),
    blue: (
        <Box
            zIndex={-100}
            position="fixed"
            top={0}
            left={0}
            w="full"
            h="full"
            pointerEvents="none"
            bgGradient="{gradients.psone}"
            WebkitMaskImage='url("/games.svg")'
            WebkitMaskSize="450px auto"
        />
    ),
};

const Layout = () => {
    useToastBlock();
    useWheelChange();
    useEnergyChange();
    useBalanceChange();
    useActivePlayersSubscription();
    useItemReceivedSubscription();
    useStreamStatusChangeSubscription();
    const theme = useSettingsStore(state => state.theme);

    return (
        <>
            <Header />
            <Flex as="main" justify="center" w="100%" overflowX="hidden" p="0" m="0">
                {themes[theme]}
                <Box maxW="vw">
                    <Outlet />
                </Box>
            </Flex>
            <ScrollRestoration />
            <Toaster />
            <ItemDetailsDialog />
        </>
    );
};

export default Layout;
