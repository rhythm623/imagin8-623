
// ==========================================
// IMAGIN8 623
// VERIFIED MUSIC LIBRARY
// Database Foundation v1.0.0
// ==========================================

window.IMAGIN8MusicLibrary = {

version: '1.0.0',

categories: [
'Popular Picks',
'Hidden Gems',
'Unexpected Choices'
],

tracks: [],

// VERIFIED DIRECT APPLE MUSIC LINKS

directAppleLinks: {

'Walk This Way|Run-D.M.C.':
'https://music.apple.com/us/song/254344996',

'Concrete Schoolyard|Jurassic 5':
'https://music.apple.com/us/song/1777704238',

'They Reminisce Over You (T.R.O.Y.)|Pete Rock & C.L. Smooth':
'https://music.apple.com/us/song/217509668',

'Respiration|Black Star':
'https://music.apple.com/us/song/1440800956'

},

normalize(value){

return String(value || '')
.normalize('NFD')
.replace(/[\u0300-\u036f]/g,'')
.toLowerCase()
.replace(/[^a-z0-9]/g,'');

},

getKey(title,artist){

return this.normalize(title) +
'|' +
this.normalize(artist);

},

addTrack(track){

const key = this.getKey(
track.title,
track.artist
);

const duplicate = this.tracks.some(item =>
this.getKey(item.title,item.artist) === key
);

if(duplicate)return false;

const directKey =
track.title + '|' + track.artist;

const appleURL =
this.directAppleLinks[directKey] || '';

this.tracks.push({

...track,

id: this.tracks.length,

recordingKey: key,

links: {

appleMusic: appleURL,
spotify: '',
youtube: ''

},

verification: {

appleMusic: appleURL
? 'verified'
: 'pending',

spotify: 'pending',

youtube: 'pending',

lyrics: 'pending',

ageSuitability: 'pending'

}

});

return true;

},

addTracks(tracks){

tracks.forEach(track =>
this.addTrack(track)
);

},

getTracks(){

return this.tracks;

},

getStats(){

return {

total: this.tracks.length,

appleVerified: this.tracks.filter(
track =>
track.verification.appleMusic === 'verified'
).length,

spotifyVerified: this.tracks.filter(
track =>
track.verification.spotify === 'verified'
).length,

youtubeVerified: this.tracks.filter(
track =>
track.verification.youtube === 'verified'
).length,

lyricsReviewed: this.tracks.filter(
track =>
track.verification.lyrics === 'verified'
).length

};

}

};

// END OF MUSIC DATABASE FOUNDATION

// ==========================================
// IMAGIN8 623
// MUSIC DATABASE IMPORT ENGINE
// ==========================================

function importIMAGIN8Tracks(original, expanded){

const library = window.IMAGIN8MusicLibrary;

library.addTracks(original.map(s => ({

title: s[0],
artist: s[1],
category: s[2],
moods: s[3],
genres: s[4].replace('Hip Hop','').trim(),
energy: s[5],
vocals: s[6],
tags: s[7]

})));

library.addTracks(expanded.map(s => ({

title: s[0],
artist: s[1],
category: library.categories[s[2]],
genres: s[3],
moods: s[4],
energy: s[5],
vocals: s[6],
tags: s[7]

})));

console.log(
'IMAGIN8 Music Library:',
library.getStats()
);

}

// END OF MUSIC DATABASE IMPORT ENGINE
