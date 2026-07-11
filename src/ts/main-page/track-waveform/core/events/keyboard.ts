import { play, stop } from '@/ts/main-page/track-waveform/audio';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleKeyDown(event: KeyboardEvent) {
    if (event.code !== 'Space') return;
    event.preventDefault();

    if (state.isPlaying || state.isFadingOut) {
        stop();
        state.setPlaybackStatus('paused');
    } else {
        play();
        state.setPlaybackStatus('playing');
    }
}
