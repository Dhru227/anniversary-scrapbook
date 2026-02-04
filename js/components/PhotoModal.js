export function renderPhotoModal(image) {
    return `
    <div id="modal-backdrop" class="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="relative bg-[var(--stardew-bg)] p-2 border-[4px] border-[var(--stardew-border)] shadow-2xl max-w-2xl w-full">
            
            <button id="close-modal" class="absolute -top-4 -right-4 w-10 h-10 bg-[#cc4444] border-b-4 border-[#8b2222] text-white font-bold text-2xl flex items-center justify-center cursor-pointer hover:bg-[#ff5555] active:border-b-0 active:translate-y-1 z-10">
                ×
            </button>
            
            <div class="bg-[var(--stardew-panel)] p-4 border-2 border-[var(--stardew-border)]">
                <div class="aspect-video w-full bg-[var(--stardew-border)]/10 overflow-hidden mb-6 border-2 border-[var(--stardew-border)]">
                    <img src="${image.src}" alt="${image.caption}" class="w-full h-full object-contain">
                </div>

                <div class="text-center space-y-2">
                    <h2 class="retro-font text-4xl text-[var(--stardew-text)] uppercase tracking-tighter font-bold">
                        ${image.caption}
                    </h2>
                    <p class="retro-font text-xl text-[var(--stardew-text)] leading-tight opacity-90">
                        ${image.description || "A beautiful moment captured forever."}
                    </p>
                </div>
            </div>

            <div class="absolute -top-1 -left-1 w-4 h-4 bg-[var(--stardew-wood-dark)] border-2 border-[var(--stardew-border)]"></div>
            <div class="absolute -top-1 -right-1 w-4 h-4 bg-[var(--stardew-wood-dark)] border-2 border-[var(--stardew-border)]"></div>
            <div class="absolute -bottom-1 -left-1 w-4 h-4 bg-[var(--stardew-wood-dark)] border-2 border-[var(--stardew-border)]"></div>
            <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-[var(--stardew-wood-dark)] border-2 border-[var(--stardew-border)]"></div>
        </div>
    </div>
    `;
}