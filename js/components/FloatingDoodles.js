export function renderFloatingDoodles() {
    const icons = ['🍒', '⭐', '❤️', '✨'];
    const count = 15; // Number of floating elements
    let html = '';

    for (let i = 0; i < count; i++) {
        const icon = icons[Math.floor(Math.random() * icons.length)];
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 6 + Math.random() * 4;

        html += `
            <div class="absolute pointer-events-none text-2xl opacity-40 animate-float"
                 style="left: ${left}vw; top: ${top}vh; animation-delay: ${delay}s; animation-duration: ${duration}s;">
                ${icon}
            </div>
        `;
    }
    return html;
}