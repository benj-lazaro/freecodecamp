const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122,
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108,
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128,
    },
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115,
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124,
    },
  ],
];

function flattenPlaylists(playlist) {
  const flatPlaylist = [];

  if (!Array.isArray(playlist)) {
    return [];
  }

  for (let i = 0; i < playlist.length; i++) {
    for (let j = 0; j < playlist[i].length; j++) {
      playlist[i][j].source = [i, j];
      flatPlaylist.push(playlist[i][j]);
    }
  }

  return flatPlaylist;
}

function scoreTracks(flatPlaylist) {
  const scoredTracks = [];

  for (let i = 0; i < flatPlaylist.length; i++) {
    flatPlaylist[i].score =
      flatPlaylist[i].votes * 10 - Math.abs(flatPlaylist[i].bpm - 120);

    scoredTracks.push(flatPlaylist[i]);
  }

  return scoredTracks;
}

function dedupeTracks(scoredTracks) {
  const seen = [];

  return scoredTracks.filter((track) => {
    if (seen.includes(track.trackId)) return false;
    seen.push(track.trackId);
    return true;
  });
}

function enforceArtistQuota(dedupedTracks, maxPerArtist) {
  const enforcedQuota = [];

  for (let i = 0; i < dedupedTracks.length; i++) {
    console.log(dedupedTracks[i]);

    let occurrence = 0;

    if (occurrence < maxPerArtist) {
      for (let j = i + 1; j < dedupedTracks.length; j++) {
        if (dedupedTracks[i].artist === dedupedTracks[j].artists) {
          occurrence += 1;
          console.log("Ping");
        }
      }
    }
  }
}

// Test Case
let flatPlaylist = flattenPlaylists(playlists);

let scoredTracks = scoreTracks(flatPlaylist);

let dedupedTracks = dedupeTracks(scoredTracks);

let enforcedArtistQuota = enforceArtistQuota(dedupedTracks, 1);
console.log(enforcedArtistQuota);
