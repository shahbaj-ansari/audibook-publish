import { BOOK_STATUS, EPISODE_STATUS } from '../constants/statuses';

const bookStatuses = [
  BOOK_STATUS.DRAFT,
  BOOK_STATUS.PUBLISHED,
  BOOK_STATUS.REJECTED,
  BOOK_STATUS.IN_REVIEW,
  BOOK_STATUS.PARTIALLY_PUBLISHED,
];

const episodeStatuses = [
  EPISODE_STATUS.DRAFT,
  EPISODE_STATUS.PUBLISHED,
  EPISODE_STATUS.REJECTED,
  EPISODE_STATUS.IN_REVIEW,
];

const bookNames = [
  'The Midnight Chronicles', 'Echoes of Tomorrow', 'Shadows of the Deep',
  'The Last Frontier', 'Whispers in the Wind', 'Crimson Tide Rising',
  'Beyond the Horizon', 'The Silent Storm', 'Forgotten Realms',
  'Starfall Chronicles', 'The Iron Throne', 'Darkest Hours',
  'The Phantom Chronicles', 'Storm of Swords', 'The Golden Key',
  'Beneath the Surface', 'The Awakening', 'Labyrinth of Lies',
  'The Crystal Maze', 'Fire and Shadow', 'The Broken Path',
  'Realm of Shadows', 'The Lost City', 'Wings of Destiny',
  'The Ancient Code', 'Midnight Sun', 'The Forbidden Forest',
  'Blood and Honor', 'The Eternal Flame', 'Echoes of Silence',
  'The Wandering Star', 'Tales of the Forgotten', 'The Dark Tower',
  'Chronicles of Fire', 'The Hidden World', 'Voices in the Dark',
  'The Emerald Isle', 'Return of the King', 'The Time Keeper',
  'Souls of the Deep', 'The Clockwork City', 'Desert Wind',
  'The Neon Prophecy', 'Beyond the Veil', 'The Oracle Speaks',
  'Tides of Fate', 'The Shattered Realm', 'Ghost in the Machine',
  'The Convergence', 'Silver Lining', 'The Crimson Dawn',
  'Fractured Skies', 'The Deep Blue', 'Quantum Shadows',
  'The Last Light', 'Echoes of War', 'The Purple Rain',
  'Chronicles of Ice', 'The Digital Storm', 'Hidden Paths',
  'The Burning Forest', 'Ocean of Stars', 'The Sacred Vault',
  'Parallel Lives', 'The Spectral Tide', 'Iron Will',
  'The Glass Kingdom', 'Shadows Reborn', 'The Forgotten War',
  'Celestial Bodies', 'The Lone Ranger', 'Broken Chains',
  'The Neon City', 'Rivers of Gold', 'The Phantom Ship',
  'Edge of Darkness', 'The Crystal Key', 'Fires of Revolution',
  'The Ancient Map', 'Storms of Change', 'The Lunar Chronicles',
  'Veins of Silver', 'The Obsidian Tower', 'Sparks of Hope',
  'The Void Walker', 'Embers of the Past', 'The Crimson Sea',
  'Labyrinth of Time', 'The Stone Heart', 'Gates of Thunder',
  'The Mist Walker', 'Fallen Kingdoms', 'The Quantum Age',
  'Shadows of Glory', 'The Iron Will', 'Tides of Magic',
  'The Ancient Song', 'Blood of Stars', 'The Neon Reckoning',
  'Chronicles of Sand', 'The Sacred Fire', 'Whispers of Fate',
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

const dateEnd = new Date('2025-12-31');
const dateStart = new Date('2023-01-01');

function generateEpisodes(count, seed) {
  const episodes = [];
  for (let i = 1; i <= count; i++) {
    const episodeDate = randomDate(dateStart, dateEnd);
    episodes.push({
      id: seed * 100 + i,
      title: `Episode ${i}`,
      duration: randomInt(180, 3600),
      status: episodeStatuses[randomInt(0, episodeStatuses.length - 1)],
      createdAt: episodeDate,
    });
  }
  return episodes;
}

function deriveBookStatus(episodes, forcedStatus) {
  if (forcedStatus) return forcedStatus;
  const publishedCount = episodes.filter(e => e.status === EPISODE_STATUS.PUBLISHED).length;
  if (publishedCount === 0) return BOOK_STATUS.DRAFT;
  if (publishedCount === episodes.length) return BOOK_STATUS.PUBLISHED;
  return BOOK_STATUS.PARTIALLY_PUBLISHED;
}

// Build 100+ books, at least 10 per status
export const mockAudioBooks = bookNames.map((name, index) => {
  const id = index + 1;
  const episodeCount = randomInt(3, 15);
  const episodes = generateEpisodes(episodeCount, id);

  // Force distribute statuses: first 50 books cycle through all 5; rest derive from episodes
  let forcedStatus = null;
  if (index < 50) {
    forcedStatus = bookStatuses[index % bookStatuses.length];
    if (forcedStatus === BOOK_STATUS.PUBLISHED) {
      episodes.forEach(ep => (ep.status = EPISODE_STATUS.PUBLISHED));
    } else if (forcedStatus === BOOK_STATUS.PARTIALLY_PUBLISHED) {
      const half = Math.ceil(episodes.length / 2);
      episodes.forEach((ep, i) => {
        ep.status = i < half ? EPISODE_STATUS.PUBLISHED : EPISODE_STATUS.DRAFT;
      });
    }
  }

  const status = forcedStatus || deriveBookStatus(episodes);
  const totalDuration = episodes.reduce((sum, ep) => sum + ep.duration, 0);

  return {
    id: `book-${String(id).padStart(3, '0')}`,
    name,
    totalDuration,
    status,
    createdAt: randomDate(dateStart, dateEnd),
    episodeList: episodes,
  };
});
