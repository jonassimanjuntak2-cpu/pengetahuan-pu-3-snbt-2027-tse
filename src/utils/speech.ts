export type SpeechStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

function splitLongText(text: string, maxLen = 220): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).trim().length <= maxLen) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        // Fallback split on commas/semicolons
        const parts = sentence.split(/(?<=[,;])\s+/);
        let sub = '';
        for (const p of parts) {
          if ((sub + ' ' + p).trim().length <= maxLen) {
            sub = (sub + ' ' + p).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = p;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function pickNaturalVoice(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (!candidates.length) return null;

  // Prefer natural / Google / Microsoft neural Indonesian or English voices
  const preferred =
    candidates.find((v) => /google|natural|neural|gadis|ardi|damayanti|aria|samantha/i.test(v.name)) ??
    candidates.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    candidates[0];

  return preferred ?? null;
}

export class SpeechController {
  private segments: { text: string; lang: 'id-ID' | 'en-US' }[] = [];
  private index = 0;
  private status: SpeechStatus = 'idle';
  private activeKey: string | null = null;
  private onStateChange: (status: SpeechStatus, activeKey: string | null) => void;
  private runToken = 0;

  constructor(onStateChange: (status: SpeechStatus, activeKey: string | null) => void) {
    this.onStateChange = onStateChange;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.status = 'unsupported';
    }
  }

  private emit() {
    this.onStateChange(this.status, this.activeKey);
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public speak(input: SpeechSegment[], key: string, rate = 0.94): void {
    if (!this.isSupported()) {
      this.status = 'unsupported';
      this.emit();
      return;
    }

    this.stop();
    const expanded: { text: string; lang: 'id-ID' | 'en-US' }[] = [];
    for (const seg of input) {
      for (const chunk of splitLongText(seg.text)) {
        expanded.push({ text: chunk, lang: seg.lang });
      }
    }
    if (!expanded.length) return;

    this.segments = expanded;
    this.index = 0;
    this.activeKey = key;
    this.status = 'playing';
    const token = ++this.runToken;
    this.emit();
    this.playNext(token, rate);
  }

  private playNext(token: number, rate: number): void {
    if (token !== this.runToken || !this.isSupported()) return;
    if (this.index >= this.segments.length) {
      this.status = 'idle';
      this.activeKey = null;
      this.emit();
      return;
    }

    const seg = this.segments[this.index];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = seg.lang;
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voice = pickNaturalVoice(seg.lang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (token !== this.runToken) return;
      this.index += 1;
      this.playNext(token, rate);
    };

    utterance.onerror = () => {
      if (token !== this.runToken) return;
      this.status = 'idle';
      this.activeKey = null;
      this.emit();
    };

    window.speechSynthesis.speak(utterance);
  }

  public pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  public resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  public repeat(rate = 0.94): void {
    if (!this.isSupported() || !this.segments.length || !this.activeKey) return;
    const savedSegments = [...this.segments];
    const savedKey = this.activeKey;
    this.stop();
    this.segments = savedSegments;
    this.index = 0;
    this.activeKey = savedKey;
    this.status = 'playing';
    const token = ++this.runToken;
    this.emit();
    this.playNext(token, rate);
  }

  public stop(): void {
    this.runToken += 1;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    if (this.status !== 'unsupported') {
      this.status = 'idle';
    }
    this.activeKey = null;
    this.emit();
  }
}
