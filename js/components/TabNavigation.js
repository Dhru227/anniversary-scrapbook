export function renderTabNavigation(activeTab) {
    const tabs = [
        { id: 'home', label: 'Cover', color: '#348e3d' },
        { id: 'story', label: 'Our Story', color: '#e6a05d' },
        { id: 'gallery', label: 'Memories', color: '#4169e1' }
    ];

    return `
    <div class="hidden md:flex flex-col gap-2 fixed left-[calc(50%+570px)] top-1/2 -translate-y-1/2 z-40">
        ${tabs.map(tab => `
            <button onclick="window.switchTab('${tab.id}')" 
                class="w-16 h-24 rounded-r-lg transition-all flex items-center justify-center cursor-pointer border-r-4 border-b-4 border-black/20
                ${activeTab === tab.id ? 'translate-x-2 w-20' : 'hover:translate-x-1'}"
                style="background-color: ${tab.color};">
                <span class="retro-font text-white -rotate-90 whitespace-nowrap uppercase font-bold text-xs">${tab.label}</span>
            </button>
        `).join('')}
    </div>
    <div class="md:hidden fixed bottom-0 left-0 right-0 bg-[#f9d9a5] border-t-4 border-[#4d2b1a] flex justify-around p-3 z-50">
        ${tabs.map(tab => `
            <button onclick="window.switchTab('${tab.id}')" class="flex flex-col items-center">
                <div class="w-3 h-3 rounded-full mb-1" style="background-color: ${tab.color}"></div>
                <span class="retro-font text-xs uppercase" style="color: #4b2413">${tab.label}</span>
            </button>
        `).join('')}
    </div>`;
}