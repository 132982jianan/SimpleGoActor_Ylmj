const STORAGE_BGM_VOL = 'ylmj_bgm_vol';
const STORAGE_SFX_VOL = 'ylmj_sfx_vol';
const STORAGE_MUTED = 'ylmj_muted';

class AudioManager {
  private bgmAudio: HTMLAudioElement | null = null;
  private currentBgm = '';
  public bgmVolume = Number(localStorage.getItem(STORAGE_BGM_VOL) ?? '0.35');
  public sfxVolume = Number(localStorage.getItem(STORAGE_SFX_VOL) ?? '0.8');
  public muted = localStorage.getItem(STORAGE_MUTED) === 'true';

  public setBgmVolume(vol: number): void {
    this.bgmVolume = Math.max(0, Math.min(1, vol));
    localStorage.setItem(STORAGE_BGM_VOL, String(this.bgmVolume));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.muted ? 0 : this.bgmVolume;
    }
  }

  public setSfxVolume(vol: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    localStorage.setItem(STORAGE_SFX_VOL, String(this.sfxVolume));
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    localStorage.setItem(STORAGE_MUTED, String(muted));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.muted ? 0 : this.bgmVolume;
    }
  }

  public playBgm(name: 'bgMain' | 'bgFight'): void {
    const src = `/assets/sounds/${name}.mp3`;
    if (this.currentBgm === src && this.bgmAudio && !this.bgmAudio.paused) {
      return;
    }
    this.stopBgm();
    this.currentBgm = src;
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.muted ? 0 : this.bgmVolume;
    this.bgmAudio = audio;
    audio.play().catch(() => {
      // 浏览器首次自动播放策略限制，待用户点击后重试
    });
  }

  public stopBgm(): void {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.currentTime = 0;
      this.bgmAudio = null;
    }
    this.currentBgm = '';
  }

  public playSfx(path: string): void {
    if (this.muted || this.sfxVolume <= 0) return;
    const audio = new Audio(`/assets/sounds/${path}`);
    audio.volume = this.sfxVolume;
    audio.play().catch(() => {
      // ignore autoplay block
    });
  }

  public playClick(): void {
    this.playSfx('btnClick.mp3');
  }

  /**
   * 播放打牌语音（映射至原版 nv/ 目录 1~9万=21~29, 1~9筒=1~9, 1~9条=11~19）
   */
  public playTileVoice(tileId: number): void {
    let voiceNum = 1;
    if (tileId >= 0 && tileId <= 8) {
      voiceNum = tileId + 1; // 筒 1~9
    } else if (tileId >= 9 && tileId <= 17) {
      voiceNum = tileId - 9 + 11; // 条 11~19
    } else if (tileId >= 18 && tileId <= 26) {
      voiceNum = tileId - 18 + 21; // 万 21~29
    }
    this.playSfx(`nv/${voiceNum}.mp3`);
  }

  public playActionVoice(action: 'peng' | 'gang' | 'hu' | 'zimo'): void {
    const map: Record<string, string> = {
      peng: 'nv/peng1.mp3',
      gang: 'nv/gang1.mp3',
      hu: 'nv/hu1.mp3',
      zimo: 'nv/zimo1.mp3',
    };
    this.playSfx(map[action] || 'give.mp3');
  }

  public playQuickChat(soundFile: string): void {
    if (!soundFile) return;
    this.playSfx(soundFile);
  }
}

export const audioManager = new AudioManager();
