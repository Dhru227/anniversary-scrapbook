export function renderPowerpuffGirls() {
    // We use a base class 'animate-follow' and staggered delays
    return `
    <div id="girl-1" class="fixed top-10 left-10 z-50 cursor-grab active:cursor-grabbing w-32 animate-follow" 
         style="animation-delay: 0s;">
        <img src="assets/images/powerfuff1.png" alt="Bubbles" class="w-full drop-shadow-2xl pointer-events-none">
    </div>

    <div id="girl-2" class="fixed top-10 left-10 z-50 cursor-grab active:cursor-grabbing w-32 animate-follow" 
         style="animation-delay: -5s;">
        <img src="assets/images/powerfuff2.png" alt="Blossom" class="w-full drop-shadow-2xl pointer-events-none">
    </div>

    <div id="girl-3" class="fixed top-10 left-10 z-50 cursor-grab active:cursor-grabbing w-32 animate-follow" 
         style="animation-delay: -10s;">
        <img src="assets/images/powerfuff3.png" alt="Buttercup" class="w-full drop-shadow-2xl pointer-events-none">
    </div>

    <div id="girl-4" class="fixed top-10 left-10 z-50 cursor-grab active:cursor-grabbing w-32 animate-follow" 
         style="animation-delay: -15s;">
        <img src="assets/images/powerfuff4.png" alt="Special" class="w-full drop-shadow-2xl pointer-events-none">
    </div>
    `;
}