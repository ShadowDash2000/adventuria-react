export const pbCollections = {
    players: 'players',
    genres: 'genres',
    items: 'items',
    rules: 'rules',
    audioPresets: 'audio_presets',
    audio: 'audio',
    seasons: 'seasons',
};

export const playerSchema = {
    id: 'id',
    disabled: 'disabled',
    debug: 'debug',
    name: 'name',
    avatar: 'avatar',
    color: 'color',
    twitch: 'twitch',
    youTube: 'youtube',
    youTubeChannelId: 'youtube_channel_id',
    isStreamLive: 'is_stream_live',
};

export const audioPresetSchema = { id: 'id', name: 'name', slug: 'slug', audio: 'audio' };

export const audioSchema = { id: 'id', name: 'name', audio: 'audio', duration: 'duration' };

export const seasonsSchema = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    seasonDateStart: 'season_date_start',
    seasonDateEnd: 'season_date_end',
};
