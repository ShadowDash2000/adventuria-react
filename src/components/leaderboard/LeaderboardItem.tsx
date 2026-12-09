import { Box, Table, Link as ChakraLink } from '@chakra-ui/react';
import { PlayerAvatar } from '@components/PlayerAvatar';
import { PlayerProfileLink } from '@components/profile/Link';
import type { PlayerLeaderboard } from '@shared/query/requests/leaderboard';

interface LeaderboardItemProps {
    player: PlayerLeaderboard;
}

export const LeaderboardItem = ({ player }: LeaderboardItemProps) => {
    return (
        <Table.Row bg="none">
            <Table.Cell>
                <Box position="relative" w={12} h={12}>
                    <PlayerAvatar
                        avatarUrl={player.avatar}
                        color={player.color}
                        w="full"
                        h="full"
                        isStreamLive={player.is_stream_live}
                        showStreamLive
                    />
                </Box>
            </Table.Cell>
            <Table.Cell>
                <ChakraLink asChild>
                    <PlayerProfileLink playerName={player.name}>{player.name}</PlayerProfileLink>
                </ChakraLink>
            </Table.Cell>
            <Table.Cell>{player.points}</Table.Cell>
            <Table.Cell>{player.games_completed}</Table.Cell>
            <Table.Cell>{player.rerolls}</Table.Cell>
            <Table.Cell>{player.drops}</Table.Cell>
            <Table.Cell>{player.cells_passed}</Table.Cell>
            <Table.Cell>{player.drops_in_a_row}</Table.Cell>
        </Table.Row>
    );
};
