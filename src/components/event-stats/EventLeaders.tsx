import { Box, HStack, Icon, Spinner, type StackProps, Text, VStack } from '@chakra-ui/react';
import { PlayerProfileLink } from '@components/profile/Link';
import { PlayerAvatar } from '@components/PlayerAvatar';
import { FaCrown } from 'react-icons/fa6';
import { useAppContext } from '@context/AppContext';
import { useQuery } from '@tanstack/react-query';
import { leaderboardQueryOptions } from '@shared/query/requests/leaderboard';

const CROWN_COLORS = ['yellow.400', 'gray.300', 'orange.400'];

const PLAYER_SIZES = { first: 28, other: 20 };

export const EventLeaders = ({ ...props }: StackProps) => {
    const { gameState, isGameStateSuccess } = useAppContext();

    const leaderboard = useQuery({
        ...leaderboardQueryOptions(gameState?.season || '', 3),
        enabled: isGameStateSuccess,
        refetchOnWindowFocus: false,
    });

    if (leaderboard.isPending) {
        return <Spinner />;
    }

    if (leaderboard.isError) {
        return <Text>Error: {leaderboard.error?.message}</Text>;
    }

    const firstPlace = leaderboard.data[0];
    const secondAndThird = leaderboard.data.slice(1, 3);

    return (
        <VStack gap={6} align="center" {...props}>
            {firstPlace && (
                <VStack gap={3}>
                    <Box position="relative" pt={4}>
                        <Icon
                            as={FaCrown}
                            color={CROWN_COLORS[0]}
                            boxSize={8}
                            position="absolute"
                            top={0}
                            left="50%"
                            transform="translate(-50%, -60%)"
                        />
                        <PlayerAvatar
                            avatarUrl={firstPlace.avatar}
                            color={firstPlace.color}
                            w={PLAYER_SIZES.first}
                            h={PLAYER_SIZES.first}
                        />
                    </Box>
                    <PlayerProfileLink playerName={firstPlace.name}>
                        <Text fontWeight={600} fontSize="lg">
                            {firstPlace.name}
                        </Text>
                    </PlayerProfileLink>
                </VStack>
            )}

            <HStack gap={8} align="start" justify="center">
                {secondAndThird.map((playerProgress, index) => (
                    <VStack key={playerProgress.id} gap={3}>
                        <Box position="relative" pt={4}>
                            <Icon
                                as={FaCrown}
                                color={CROWN_COLORS[index + 1]}
                                boxSize={7}
                                position="absolute"
                                top="0"
                                left="50%"
                                transform="translate(-50%, -60%)"
                            />
                            <PlayerAvatar
                                avatarUrl={playerProgress.avatar}
                                color={playerProgress.color}
                                w={PLAYER_SIZES.other}
                                h={PLAYER_SIZES.other}
                            />
                        </Box>
                        <PlayerProfileLink playerName={playerProgress.name}>
                            <Text fontWeight={600} fontSize="lg">
                                {playerProgress.name}
                            </Text>
                        </PlayerProfileLink>
                    </VStack>
                ))}
            </HStack>
        </VStack>
    );
};
