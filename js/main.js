
/**
 * Anniversary Scrapbook - Main Logic
 * Integrates: Stardew Aesthetic, Tab Navigation, PhotoModal, and Interactive Widgets
 */

import { renderLandingOverlay } from './components/LandingOverlay.js';
import { renderPolaroid } from './components/Polaroid.js';
import { renderMusicPlayer } from './components/MusicPlayer.js';
import { renderHandDrawnCalendar } from './components/HandDrawnCalendar.js';
import { renderPowerpuffGirls } from './components/PowerpuffGirls.js';
import { renderTabNavigation } from './components/TabNavigation.js';
import { renderPhotoModal } from './components/PhotoModal.js';
import { GALLERY_IMAGES } from './data/galleryImages.js';

// --- State Management ---
let state = {
    hasEntered: false,
    activeTab: 'home'
};

let landingState = {
    noClickCount: 0,
    noText: "Not yet",
    yesScale: 1
};

// --- DOM Containers ---
const appContainer = document.getElementById('main-content');
const widgetContainer = document.getElementById('music-player-container');
const girlsContainer = document.getElementById('powerpuff-container');
const navContainer = document.getElementById('tab-navigation');

/**
 * Tab Switcher Function
 * Attached to window so HTML onclick attributes can access it.
 */
window.switchTab = (tabId) => {
    state.activeTab = tabId;
    renderAppContent();
};

/**
 * Initial Entry Point
 */
function init() {
    if (!state.hasEntered) {
        appContainer.innerHTML = renderLandingOverlay(landingState.noText, landingState.yesScale);
        setupOverlayListeners();
    }
}

/**
 * Landing Page Logic: Handles the expanding "Yes" button.
 */
function setupOverlayListeners() {
    const enterBtn = document.getElementById('enter-btn');
    const noBtn = document.getElementById('no-btn');

    noBtn?.addEventListener('click', () => {
        landingState.noClickCount++;
        landingState.yesScale += 0.35; // Grow the YES button

        const phrases = ["Are you sure?", "Really?", "Think again!", "You have no choice!", "YES is better!"];
        landingState.noText = phrases[Math.min(landingState.noClickCount - 1, phrases.length - 1)];

        // Re-render overlay with updated scale/text
        appContainer.innerHTML = renderLandingOverlay(landingState.noText, landingState.yesScale);
        setupOverlayListeners(); // Re-attach listeners to new buttons
    });

    enterBtn?.addEventListener('click', () => {
        state.hasEntered = true;
        renderAppContent();
    });
}

/**
 * Main Content Renderer
 * Manages tab switching and persistent widgets.
 */
function renderAppContent() {
    // 1. Render Navigation
    if (navContainer) {
        navContainer.innerHTML = renderTabNavigation(state.activeTab);
    }

    // 2. Generate Content based on Active Tab
    let contentHtml = '';
    if (state.activeTab === 'home') {
        contentHtml = `
            <div class="text-center py-20 space-y-8 fade-in">
                <h1 class="handwriting-font text-8xl text-cherry-red drop-shadow-md">Our Story</h1>
                <p class="serif-font text-xl text-charcoal italic max-w-lg mx-auto">
                    A digital scrapbook of us.
                </p>
            </div>`;
    }
    else if (state.activeTab === 'story') {
        contentHtml = `
            <div class="grid md:grid-cols-2 gap-12 items-start fade-in px-4">
                ${renderHandDrawnCalendar()}
                <div class="bg-white/80 p-8 shadow-lg rotate-1 border border-[#eaddcf] relative">
                    <h3 class="handwriting-font text-2xl text-cherry-red mb-4"></h3>
                    <p class="serif-font text-lg text-charcoal leading-relaxed">
                        You know that i really like you noh!!!
                    </p>
                </div>
            </div>`;
    }
    else if (state.activeTab === 'gallery') {
        // Masonry Layout for 30+ images
        contentHtml = `
            <div class="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 fade-in">
                ${GALLERY_IMAGES.map((img, index) => renderPolaroid(img, index)).join('')}
            </div>`;
    }

    // Wrap content in a relative div to sit above the background image
    appContainer.innerHTML = `<div class="relative z-10">${contentHtml}</div>`;

    // 3. Attach Gallery Listeners (only if in gallery tab)
    if (state.activeTab === 'gallery') {
        setupGalleryListeners();
    }

    // 4. Update Persistent Widgets
    if (girlsContainer) {
        girlsContainer.innerHTML = renderPowerpuffGirls();
        // Drag logic is handled by CSS followPath animation, 
        // but we add setupDraggable if manual movement is needed.
        setupDraggableGirls();
    }

    if (widgetContainer) {
        widgetContainer.innerHTML = renderMusicPlayer();
        setupMusicLogic();
        setupMusicDraggable();
    }
}

/**
 * PhotoModal Expansion Logic
 */
function setupGalleryListeners() {
    const polaroids = document.querySelectorAll('.polaroid-frame');
    polaroids.forEach(el => {
        el.addEventListener('click', () => {
            const index = el.getAttribute('data-index');
            const imageData = GALLERY_IMAGES[index];
            if (imageData) {
                openModal(imageData);
            }
        });
    });
}

function openModal(image) {
    let modalLayer = document.getElementById('modal-layer');
    if (!modalLayer) {
        modalLayer = document.createElement('div');
        modalLayer.id = 'modal-layer';
        document.body.appendChild(modalLayer);
    }

    modalLayer.innerHTML = renderPhotoModal(image);

    const closeBtn = document.getElementById('close-modal');
    const backdrop = document.getElementById('modal-backdrop');

    const closeModal = () => { modalLayer.innerHTML = ''; };

    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
    });
}

/**
 * Audio Logic & Progress Bar
 */
function setupMusicLogic() {
    const audio = document.getElementById('bg-music');
    const playBtn = document.getElementById('play-pause-btn');
    const disk = document.getElementById('music-disk');
    const status = document.getElementById('music-status');
    const progress = document.getElementById('progress-fill');

    if (!audio || !playBtn) return;

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(e => console.log("Audio play failed:", e));
            playBtn.innerHTML = '⏸';
            status.textContent = 'Now Playing';
            disk?.classList.add('animate-spin-slow');
        } else {
            audio.pause();
            playBtn.innerHTML = '▶';
            status.textContent = 'Paused';
            disk?.classList.remove('animate-spin-slow');
        }
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration && progress) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progress.style.width = `${percent}%`;
        }
    });
}

/**
 * Draggable Widgets (Music Player & Girls)
 */
function setupMusicDraggable() {
    const player = document.getElementById('music-player');
    if (!player) return;

    let isDragging = false;
    let offset = { x: 0, y: 0 };

    player.addEventListener('mousedown', (e) => {
        isDragging = true;
        offset.x = e.clientX - player.offsetLeft;
        offset.y = e.clientY - player.offsetTop;
        player.style.zIndex = 100;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        player.style.left = `${e.clientX - offset.x}px`;
        player.style.top = `${e.clientY - offset.y}px`;
        player.style.bottom = 'auto'; // Disable fixed bottom positioning
        player.style.right = 'auto';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
}

function setupDraggableGirls() {
    const girls = ['girl-1', 'girl-2', 'girl-3', 'girl-4'];
    girls.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;

        el.addEventListener('mousedown', () => {
            el.style.animationPlayState = 'paused'; // Stop "Following" path while holding
        });

        document.addEventListener('mouseup', () => {
            el.style.animationPlayState = 'running';
        });
    });
}

// Start App
init();