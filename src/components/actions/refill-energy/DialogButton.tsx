import { Dialog, Portal } from '@chakra-ui/react';
import { Button } from '@theme/button';
import { FaGasPump } from 'react-icons/fa';
import { Content } from './Content';

export const DialogButton = () => {
    return (
        <Dialog.Root variant="transparent" lazyMount unmountOnExit size="xl">
            <Dialog.Trigger asChild>
                <Button colorPalette="orange">
                    <FaGasPump />
                    Заправка
                </Button>
            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop></Dialog.Backdrop>
                <Dialog.Positioner>
                    <Dialog.Content alignItems="center" my={0}>
                        <Content />
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};
