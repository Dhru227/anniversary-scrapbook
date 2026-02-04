export function renderMusicPlayer() {
    return `
    <div id="music-player" class="fixed bottom-6 left-6 z-40 w-64 bg-white p-3 border-2 border-[#ffb7c5] rounded-xl shadow-[4px_4px_0_0_#ffb7c5]">
        <audio id="bg-music" loop>
            <source src="assets/music/your-song.mp3" type="audio/mpeg">
        </audio>

        <div class="flex items-center gap-3 mb-3">
            <div id="music-disk" class="w-10 h-10 bg-[#ffb7c5] rounded-full flex items-center justify-center">
                <span class="text-xs">🎵</span>
            </div>
            <div class="overflow-hidden">
                <p class="retro-font text-sm font-bold text-cherry-red truncate">OUR_SONG.MP3</p>
                <div id="music-status" class="serif-font text-[10px] text-charcoal uppercase">Paused</div>
            </div>
        </div>

        <div class="h-1.5 w-full bg-[#f0f0f0] rounded-full overflow-hidden mb-3">
            <div id="progress-fill" class="h-full bg-cherry-red w-0 transition-all duration-300"></div>
        </div>

        <div class="flex items-center justify-center gap-4">
            <button id="play-pause-btn" style="background-color: #cc0000; color: white; width: 60px; height: 60px; border-radius: 50%; font-size: 24px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                ▶
            </button>
        </div>
    </div>
    `;
}