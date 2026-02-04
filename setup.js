const fs = require('fs');
const path = require('path');

// 1. Define Folder Structure based on Blueprint Section 1
const folders = [
    'assets/images',
    'assets/icons',
    'css',
    'js/components',
    'js/data'
];

// 2. Define File Content based on Blueprint Design System (Section 2)
const files = {
    // Global Styles & CSS Variables [cite: 7-18, 32, 39]
    'css/globals.css': `/* Primary Colors */
:root {
    --cherry-red: #cc0000;
    --deep-red: #8b0000;
    --cherry-blossom: #ffb7c5;
    --cream: #FFFDD0;
    --paper: #fdfbf7;
    --charcoal: #4A4A4A;
    
    /* Spacing & Radius */
    --spacing-base: 0.25rem;
    --radius: 0.625rem;
}

/* Typography [cite: 22-26] */
.handwriting-font { font-family: 'Gloria Hallelujah', cursive; }
.retro-font { font-family: 'VT323', monospace; }
.serif-font { font-family: 'Playfair Display', serif; }

/* Background Patterns [cite: 61, 62, 64] */
.bg-cherry-pattern {
    background-color: var(--cream);
    background-image: 
        radial-gradient(var(--cherry-blossom) 15%, transparent 16%),
        radial-gradient(var(--cherry-blossom) 15%, transparent 16%);
    background-size: 30px 30px;
    background-position: 0 0, 15px 15px;
}

.dot-grid {
    background-image: radial-gradient(#ccc 1px, transparent 1px);
    background-size: 20px 20px;
}`,

    // Animation Keyframes [cite: 66-70]
    'css/animations.css': `@keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}
.animate-spin-slow { animation: spin-slow 3s linear infinite; }

@keyframes pulse-soft {
    50% { opacity: 0.5; }
}`,

    // CherryIcon SVG Component [cite: 74]
    'assets/icons/CherryIcon.svg': `<svg viewBox="0 0 24 24" fill="#cc0000" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 16C7 18.2091 5.20914 20 3 20C0.790861 20 0 18.2091 0 16C0 13.7909 1.79086 12 4 12C6.20914 12 7 13.7909 7 16Z" />
    <path d="M19 15C19 17.2091 17.2091 19 15 19C12.7909 19 11 17.2091 11 15C11 12.7909 12.7909 11 15 11C17.2091 11 19 12.7909 19 15Z" />
    <path d="M4 12C4 12 6.5 5 12 2C12 2 13 8 15 11" stroke="#cc0000" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`,

    // Initial HTML with proper linking [cite: 44-50]
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Anniversary Scrapbook</title>
    <link href="https://fonts.googleapis.com/css2?family=Gloria+Hallelujah&family=VT323&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <link rel="stylesheet" href="css/globals.css">
    <link rel="stylesheet" href="css/animations.css">
</head>
<body class="bg-cherry-pattern text-charcoal">
    <main id="app" class="relative min-h-screen flex items-center justify-center p-4">
        <div class="journal-page relative w-full max-w-6xl min-h-[85vh] bg-[#fafafa] shadow-2xl md:border-l-[16px] md:border-l-[#8b0000] border-r-[12px] border-[#e0e0e0]">
            <div class="dot-grid absolute inset-0 pointer-events-none"></div>
            <div id="main-content" class="relative z-10 p-8 md:p-16">
                </div>
        </div>
    </main>
    <script type="module" src="js/main.js"></script>
</body>
</html>`
};

// --- Execution Logic ---
console.log('Starting setup in D:\\Website...');

folders.forEach(folder => {
    fs.mkdirSync(path.join(__dirname, folder), { recursive: true });
});

Object.entries(files).forEach(([filePath, content]) => {
    fs.writeFileSync(path.join(__dirname, filePath), content);
});

console.log('Project Structure Generated Successfully!');