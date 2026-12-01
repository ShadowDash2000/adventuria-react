import { useState } from 'react';
import { useAppAuthContext } from '@context/AppContext';
import { handleApiResponse } from '@shared/helpers/api';
import {
    invalidateAvailableActions,
    invalidateGameState,
    invalidateRefillEnergyView,
} from '@shared/query';
import { Button } from '@theme/button';
import { Coin } from '@shared/components/Coin';

interface FullRefillButtonProps {
    price: number;
}

export const FullRefillButton = ({ price }: FullRefillButtonProps) => {
    const { pb, availableActions } = useAppAuthContext();
    const [loading, setLoading] = useState(false);
    const isActionAvailable = availableActions.includes('refill_energy_full');

    const handleRefillEnergyFull = async () => {
        const res = await refillEnergyFullRequest(pb.authStore.token);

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
                    await handleRefillEnergyFull();
                } catch (e) {
                    console.error(e);
                } finally {
                    setLoading(false);
                }
            }}
        >
            Полная заправка за {price}
            <Coin w={8} h={8} />
        </Button>
    );
};

type RefillEnergyFullSuccess = { success: true; message?: string; error?: never };

type RefillEnergyFullError = { success: false; message: string; error: string };

type RefillEnergyFullResult = RefillEnergyFullSuccess | RefillEnergyFullError;

const refillEnergyFullRequest = async (authToken: string) => {
    const res = await fetch(`${import.meta.env.VITE_PB_URL}/api/refill-energy-full`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' },
    });

    return (await res.json()) as RefillEnergyFullResult;
};
