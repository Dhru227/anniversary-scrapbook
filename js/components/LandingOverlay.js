export function renderLandingOverlay(noText = "Not yet", yesScale = 1) {
    return `
    <div id="landing-overlay" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="relative bg-[#f9d9a5] p-2 border-[4px] border-[#4d2b1a] shadow-[8px_8px_0_0_rgba(0,0,0,0.3)] max-w-md w-full">
            
            <div class="absolute -top-2 -left-2 w-6 h-6 bg-[#6e3d23] border-2 border-[#4d2b1a]"></div>
            <div class="absolute -top-2 -right-2 w-6 h-6 bg-[#6e3d23] border-2 border-[#4d2b1a]"></div>
            <div class="absolute -bottom-2 -left-2 w-6 h-6 bg-[#6e3d23] border-2 border-[#4d2b1a]"></div>
            <div class="absolute -bottom-2 -right-2 w-6 h-6 bg-[#6e3d23] border-2 border-[#4d2b1a]"></div>

            <div class="bg-[#ffebc5] p-8 border-2 border-[#4d2b1a] text-center space-y-6">
                <div class="flex justify-center gap-4 text-3xl animate-bounce">
                    <span>🍎</span><span class="animate-pulse">💎</span><span>🍎</span>
                </div>
                
                <h2 class="retro-font text-5xl text-[#4b2413] font-bold uppercase tracking-tighter">Hi Baby!</h2>
                
                <p class="retro-font text-2xl text-[#4b2413] leading-tight">
                    I made something for You.<br>
                    Ready to see it?
                </p>

                <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                    <button id="enter-btn" 
                        class="bg-[#348e3d] text-white px-8 py-3 border-b-4 border-[#1e5424] retro-font text-2xl hover:bg-[#40a34a] transition-all cursor-pointer shadow-lg active:border-b-0 active:translate-y-1"
                        style="transform: scale(${yesScale});">
                        YES
                    </button>

                    <button id="no-btn" 
                        class="bg-[#cc4444] text-white px-8 py-3 border-b-4 border-[#8b2222] retro-font text-2xl hover:bg-[#e65555] transition-all cursor-pointer active:border-b-0 active:translate-y-1">
                        ${noText}
                    </button>
                </div>
            </div>
        </div>
    </div>
    `;
}