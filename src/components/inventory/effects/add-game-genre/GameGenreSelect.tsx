import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Combobox, Portal, Spinner, Text, useListCollection } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { useDebounce } from '@uidotdev/usehooks';
import { ComboboxHiddenInput } from '@ui/combobox-hidden-input';
import { Genre, getGenresQueryOptions } from '@shared/query/requests/genres';

export const GameGenreSelect = () => {
    const [inputValue, setInputValue] = useState('');
    const inputValueDebounced = useDebounce(inputValue, 200);

    const { collection, set } = useListCollection<Genre>({
        initialItems: [],
        itemToString: item => item.name,
        itemToValue: item => item.id,
    });

    const genres = useQuery({
        ...getGenresQueryOptions(inputValueDebounced),
        refetchOnWindowFocus: false,
        placeholderData: keepPreviousData,
    });

    useEffect(() => {
        set(genres.data || []);
    }, [genres.data]);

    return (
        <Combobox.Root collection={collection} openOnClick required>
            <ComboboxHiddenInput name="genre_id" required />
            <Combobox.Label>Выберите добавочный жанр</Combobox.Label>
            <Combobox.Control>
                <Combobox.Input
                    placeholder="Поиск жанров"
                    onChange={e => setInputValue(e.target.value)}
                />
                <Combobox.IndicatorGroup>
                    <Combobox.ClearTrigger />
                    <Combobox.Trigger />
                </Combobox.IndicatorGroup>
            </Combobox.Control>
            <Portal>
                <Combobox.Positioner>
                    <Combobox.Content>
                        {genres.isPending ? (
                            <Spinner />
                        ) : genres.isError ? (
                            <Text>Error: {genres.error?.message}</Text>
                        ) : (
                            <>
                                <Combobox.Empty>Жанры не найдены</Combobox.Empty>
                                {collection.items.map(item => (
                                    <Combobox.Item item={item} key={item.id}>
                                        {item.name}
                                        <Combobox.ItemIndicator />
                                    </Combobox.Item>
                                ))}
                            </>
                        )}
                    </Combobox.Content>
                </Combobox.Positioner>
            </Portal>
        </Combobox.Root>
    );
};
