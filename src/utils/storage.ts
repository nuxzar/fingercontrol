import { FingercontrolConfig } from '../types/config';

const STORAGE_KEY = 'fingercontrol_config_v2_to_lilian';

export const DEFAULT_CONFIG: FingercontrolConfig = {
  version: 2,
  mirroredVideo: true,
  trackingVisible: true,
  slots: [
    // Left Hand — "I love you"
    {
      id: 'left-index',
      hand: 'left',
      finger: 'index',
      enabled: true,
      text: 'I',
    },
    {
      id: 'left-middle',
      hand: 'left',
      finger: 'middle',
      enabled: true,
      text: 'love',
    },
    {
      id: 'left-ring',
      hand: 'left',
      finger: 'ring',
      enabled: true,
      text: 'you',
    },
    {
      id: 'left-pinky',
      hand: 'left',
      finger: 'pinky',
      enabled: true,
      text: '💋',
    },
    // Right Hand — "so much"
    {
      id: 'right-index',
      hand: 'right',
      finger: 'index',
      enabled: true,
      text: 'so',
    },
    {
      id: 'right-middle',
      hand: 'right',
      finger: 'middle',
      enabled: true,
      text: 'much',
    },
    {
      id: 'right-ring',
      hand: 'right',
      finger: 'ring',
      enabled: true,
      text: '❤️',
    },
    {
      id: 'right-pinky',
      hand: 'right',
      finger: 'pinky',
      enabled: true,
      text: '🌸',
    },
  ],
};

export function loadConfig(): FingercontrolConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.version === 2 && Array.isArray(parsed.slots) && parsed.slots.length === 8) {
      const middle = parsed.slots.find((slot: { hand: string; finger: string; text: string }) => slot.hand === 'left' && slot.finger === 'middle');
      const ring = parsed.slots.find((slot: { hand: string; finger: string; text: string }) => slot.hand === 'left' && slot.finger === 'ring');
      if (middle?.text === 'VECTOR' && ring?.text === 'PULSE') {
        middle.text = 'PULSE';
        ring.text = 'VECTOR';
      }
      return parsed as FingercontrolConfig;
    }
  } catch (err) {
    console.warn('Failed to load configuration from localStorage, falling back to defaults:', err);
  }
  return DEFAULT_CONFIG;
}

export function saveConfig(config: FingercontrolConfig): void {
  try {
    // Only save serializable fields (strip File & AudioBuffer)
    const serializableSlots = config.slots.map((slot) => ({
      id: slot.id,
      hand: slot.hand,
      finger: slot.finger,
      enabled: slot.enabled,
      text: slot.text,
      audioFileName: slot.audioFileName,
    }));

    const serializableConfig = {
      version: 2,
      mirroredVideo: config.mirroredVideo,
      trackingVisible: config.trackingVisible,
      slots: serializableSlots,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializableConfig));
  } catch (err) {
    console.warn('Failed to save configuration to localStorage:', err);
  }
}
