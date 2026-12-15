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

export const itemSchema = {
    id: 'id',
    disabled: 'disabled',
    name: 'name',
    icon: 'icon',
    effects: 'effects',
    order: 'order',
    isUsingSlot: 'is_using_slot',
    isActiveByDefault: 'is_active_by_default',
    canDrop: 'can_drop',
    isRollable: 'is_rollable',
    description: 'description',
    type: 'type',
    price: 'price',
};

export const genresSchema = { id: 'id', idDb: 'id_db', name: 'name', checksum: 'checksum' };

export const audioPresetSchema = { id: 'id', name: 'name', slug: 'slug', audio: 'audio' };

export const audioSchema = { id: 'id', name: 'name', audio: 'audio', duration: 'duration' };

export const seasonsSchema = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    seasonDateStart: 'season_date_start',
    seasonDateEnd: 'season_date_end',
};
