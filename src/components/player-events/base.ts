import type { ReactNode } from 'react';

export abstract class PlayerEventDispenser {
    abstract eventNode(payload: unknown): ReactNode;
}
