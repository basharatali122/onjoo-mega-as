/**
 * gameConfig.js — MegaSpin only.
 *
 * LOGIN_WS_URL   : WebSocket URL for the login/spin server.
 * ORIGIN         : HTTP Origin header sent with every WS handshake.
 *                  MUST match what the real browser sends — wrong origin = rejected.
 * noWeekendSpin  : true → game has no weekend wheel, use single spin only.
 * workers        : Recommended concurrent worker count.
 *
 * MegaSpin runs on plain ws (not wss), port 8600.
 * noWeekendSpin = true — only one spin per account per day.
 */

export const GAMES = [
  {
    id:            'megaspin',
    label:         'Mega Spin',
    shortLabel:    'MS',
    emoji:         '⭐',
    color:         '#38bdf8',
    LOGIN_WS_URL:  'ws://47.251.75.73:8600/',
    GAME_VERSION:  '2.0.1',
    ORIGIN:        'http://47.251.75.73',
    noWeekendSpin: true,
    workers:       50,   // MegaSpin is permissive — push concurrency high
    note:          null,
  },
];

export const DEFAULT_GAME_ID = 'megaspin';

export function getGame(id) {
  return GAMES.find(g => g.id === id) || GAMES[0];
}
