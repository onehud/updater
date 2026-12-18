// FFF4 payload v3 codec (v2 plus speaker volume at byte 64) — keep in sync with components/utils/settings_wire.c
// Layout: docs/specs/2026-11-25-web-settings-v2.md §2
export const LEN = 65;
export const VERSION = 3;
export const CAP = { LED: 1, CONN_MODE: 2, BUZZER: 4, EMOJI: 8, SPEAKER: 16 };
export const BOARDS = ['128', 'c3', '18', 's318', 's35'];
export const SLOTS = 4;
export const RANGES = 8;
export const SPEED_OFFSET_MIN = -10;
export const SPEED_OFFSET_MAX = 20;
const BOOLS = ['autoBrightness', 'speedVolume', 'signVolume', 'mirror', 'led', 'overspeedBlink', 'emojiIdle'];
const BOOL_AT = { autoBrightness: 5, speedVolume: 7, signVolume: 8, mirror: 9, led: 10, overspeedBlink: 11, emojiIdle: 12 };

export function unpack(view) {
  if (view.byteLength !== LEN) throw new Error('HUD cần cập nhật firmware để dùng trang này');
  if (view.getUint8(0) !== VERSION) throw new Error('HUD cần cập nhật firmware để dùng trang này');
  const s = {
    caps: view.getUint8(1),
    board: BOARDS[view.getUint8(2)] ?? '128',
    brightness: view.getUint8(3),
    speakerVolume: int(view.getUint8(64), 10, 100, 'Âm lượng loa'),
    rotation: view.getUint8(4),
    theme: view.getUint8(6),
    connectionMode: view.getUint8(13),
    percent: (view.getUint8(14) & 1) === 1,
    obdOnly: (view.getUint8(14) & 2) === 2,
    obd: (view.getUint8(14) & 4) === 4,
    smart: (view.getUint8(14) & 8) === 8,
    ranges: Array.from({ length: RANGES }, (_, i) => view.getInt8(15 + i)),
    slots: Array.from({ length: SLOTS }, (_, i) => ({ start: view.getUint16(23 + 3 * i, true), level: view.getUint8(25 + 3 * i) })),
    mac: Array.from({ length: 6 }, (_, i) => view.getUint8(36 + i).toString(16).padStart(2, '0').toUpperCase()).join(':'),
    version: new TextDecoder().decode(new Uint8Array(view.buffer, view.byteOffset + 42, 22)).replace(/\0.*$/s, ''),
  };
  for (const k of BOOLS) s[k] = view.getUint8(BOOL_AT[k]) === 1;
  return s;
}

const int = (v, lo, hi, what) => {
  if (!Number.isInteger(v) || v < lo || v > hi) throw new Error(`${what} phải trong ${lo}..${hi}: ${v}`);
  return v;
};

// test = 1 asks the HUD to beep once ("Thử loa"); caps, board, MAC and version are read-only
export function pack(s, test = false) {
  const out = new Uint8Array(LEN);
  const view = new DataView(out.buffer);
  out[0] = VERSION;
  out[64] = int(s.speakerVolume, 10, 100, 'Âm lượng loa');
  out[3] = int(s.brightness, 10, 100, 'Độ sáng');
  out[4] = int(s.rotation, 0, 3, 'Xoay');
  if (![0, 2, 3].includes(s.theme)) throw new Error(`Mặt hiển thị không hợp lệ: ${s.theme}`);
  out[6] = s.theme;
  for (const k of BOOLS) out[BOOL_AT[k]] = +!!s[k];
  out[13] = int(s.connectionMode, 0, 1, 'Kết nối');
  out[14] = +!!s.percent | (+!!s.obdOnly << 1) | (+!!s.obd << 2) | (+!!s.smart << 3);   // bit 1 speed offset only for OBD, bit 2 OBD2, bit 3 SMART
  for (let i = 0; i < RANGES; i++) view.setInt8(15 + i, int(s.ranges[i], SPEED_OFFSET_MIN, SPEED_OFFSET_MAX, 'Độ lệch'));
  for (let i = 0; i < SLOTS; i++) {
    const { start, level } = s.slots[i];
    if (int(start, 0, 1410, 'Giờ') % 30) throw new Error(`Giờ phải theo bước 30 phút: ${start}`);
    view.setUint16(23 + 3 * i, start, true);
    out[25 + 3 * i] = int(level, 10, 100, 'Độ sáng khung giờ');
  }
  out[35] = +!!test;
  return out;
}
