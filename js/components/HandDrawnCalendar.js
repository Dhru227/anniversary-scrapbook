export function renderHandDrawnCalendar() {
    const days = Array.from({ length: 28 }, (_, i) => i + 1);
    const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return `
    <div class="calendar-container relative bg-[#fffaf0] p-6 shadow-xl -rotate-1 max-w-sm border border-[#e0e0e0] mx-auto">
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#333] shadow-md"></div>
        
        <div class="text-center mb-4">
            <h3 class="handwriting-font text-3xl font-black text-[#cc0000]">FEBRUARY</h3>
            <p class="retro-font text-xs text-charcoal tracking-widest">2025</p>
        </div>

        <div class="grid grid-cols-7 gap-1 mb-2 text-center border-b border-gray-200 pb-2">
            ${weekdays.map(day => `<span class="serif-font text-[10px] text-gray-400 font-bold">${day}</span>`).join('')}
        </div>

        <div class="grid grid-cols-7 gap-1 text-center">
            ${`<span></span>`.repeat(6)}
            
            ${days.map(day => {
        const isAnniversary = day === 5;
        return `
                <div class="relative group p-2 text-sm serif-font ${isAnniversary ? 'text-white' : 'text-charcoal'}">
                    ${isAnniversary ? `
                        <div class="absolute inset-0 bg-[#ffb7c5] rounded-full animate-pulse scale-110"></div>
                        <span class="relative z-10 font-bold">❤️</span>
                    ` : `
                        <span class="relative z-10 hover:text-cherry-red cursor-default">${day}</span>
                    `}
                </div>
                `;
    }).join('')}
        </div>
        
        <p class="handwriting-font text-center text-cherry-red text-sm mt-4 italic">
            The day it all changed...
        </p>
    </div>
    `;
}