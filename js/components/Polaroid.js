export function renderPolaroid(image, index) {
    // Use provided rotation or a small random tilt
    const rotation = image.rot || (Math.random() * 6 - 3);

    return `
    <div class="polaroid-frame relative inline-block p-3 pb-8 bg-[var(--stardew-panel)] border-2 border-[var(--stardew-border)] shadow-lg transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-20 cursor-pointer"
         data-index="${index}"
         style="transform: rotate(${rotation}deg);">
        
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-[var(--stardew-wood-dark)] rounded-full border-2 border-[var(--stardew-border)] shadow-md pointer-events-none">
        </div>

        <div class="aspect-square w-64 bg-black/5 overflow-hidden border border-[var(--stardew-border)]/20">
            <img src="${image.src}" 
                 alt="${image.caption}" 
                 class="w-full h-full object-cover"
                 onerror="this.src='https://placehold.co/400x400?text=Image+Not+Found'">
        </div>

        <p class="retro-font text-center text-[var(--stardew-text)] text-2xl mt-4 uppercase tracking-tighter">
            ${image.caption}
        </p>
    </div>
    `;
}