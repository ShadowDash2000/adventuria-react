import { useAppContext } from '@context/AppContext';
import { useQuery } from '@tanstack/react-query';
import { Spinner, Table, Text } from '@chakra-ui/react';
import { LeaderboardItem } from './LeaderboardItem';
import { leaderboardQueryOptions } from '@shared/query/requests/leaderboard';

export const LeaderboardContent = ({ ...props }: Table.RootProps) => {
    const { gameState, isGameStateSuccess } = useAppContext();

    const leaderboard = useQuery({
        ...leaderboardQueryOptions(gameState?.season || ''),
        enabled: isGameStateSuccess,
        refetchOnWindowFocus: false,
    });

    if (leaderboard.isPending) {
        return <Spinner />;
    }

    if (leaderboard.isError) {
        return <Text>Error: {leaderboard.error?.message}</Text>;
    }

    return (
        <Table.Root {...props}>
            <Table.Header>
                <Table.Row bg="none">
                    <Table.ColumnHeader></Table.ColumnHeader>
                    <Table.ColumnHeader>Никнейм</Table.ColumnHeader>
                    <Table.ColumnHeader>Очков</Table.ColumnHeader>
                    <Table.ColumnHeader>Завершено игр</Table.ColumnHeader>
                    <Table.ColumnHeader>Рероллов</Table.ColumnHeader>
                    <Table.ColumnHeader>Дропов</Table.ColumnHeader>
                    <Table.ColumnHeader>Пройдено клеток</Table.ColumnHeader>
                    <Table.ColumnHeader>Счётчик дропов</Table.ColumnHeader>
                </Table.Row>
            </Table.Header>
            <Table.Body>
                {leaderboard.data.map(player => (
                    <LeaderboardItem player={player} key={player.id} />
                ))}
            </Table.Body>
        </Table.Root>
    );
};
