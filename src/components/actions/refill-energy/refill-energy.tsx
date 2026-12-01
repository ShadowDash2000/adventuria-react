import { ActionDispenser } from '@components/actions/action-base';
import type { ReactNode } from 'react';
import { DialogButton } from './DialogButton';

export class RefillEnergy extends ActionDispenser {
    buttonNode(): ReactNode {
        return <DialogButton key={this.key()} />;
    }

    key() {
        return 'refill_energy';
    }
}
