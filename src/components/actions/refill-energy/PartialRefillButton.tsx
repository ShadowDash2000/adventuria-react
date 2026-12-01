import { useState } from 'react';
import { useAppAuthContext } from '@context/AppContext';
import { handleApiResponse } from '@shared/helpers/api';
import {
    invalidateAvailableActions,
    invalidateGameState,
    invalidateRefillEnergyView,
} from '@shared/query';
import { Button } from '@theme/button';
import { Icon } from '@chakra-ui/react';
import { EnergyIcon } from '@shared/components/EnergyIcon';
import { Coin } from '@shared/components/Coin';

interface PartialRefillButtonProps {
    amount: number;
    price: number;
}

export const PartialRefillButton = ({ amount, price }: PartialRefillButtonProps) => {
    const { pb, availableActions } = useAppAuthContext();
    const [loading, setLoading] = useState(false);
    const isActionAvailable = availableActions.includes('refill_energy_partial');

    const handleRefillEnergyPartial = async () => {
        const res = await refillEnergyPartialRequest(pb.authStore.token);

        if (!handleApiResponse(res)) {
            return;
        }

        await invalidateGameState();
        await invalidateAvailableActions();
        await invalidateRefillEnergyView();
    };

    return (
        <Button
            loading={loading}
            disabled={!isActionAvailable}
            onClick={async () => {
                try {
                    setLoading(true);
                    await handleRefillEnergyPartial();
                } catch (e) {
                    console.error(e);
                } finally {
                    setLoading(false);
                }
            }}
        >
            Заправить {amount}{' '}
            <Icon w={8} h={8}>
                <EnergyIcon />
            </Icon>{' '}
            за {price}
            <Coin w={8} h={8} />
        </Button>
    );
};

type RefillEnergyPartialSuccess = { success: true; message?: string; error?: never };

type RefillEnergyPartialError = { success: false; message: string; error: string };

type RefillEnergyPartialResult = RefillEnergyPartialSuccess | RefillEnergyPartialError;

const refillEnergyPartialRequest = async (authToken: string) => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/refill-energy-partial`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' },
    });

    return (await res.json()) as RefillEnergyPartialResult;
};
