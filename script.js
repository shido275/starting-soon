/**
 * --- Futuristic Stream Screen JavaScript Logic ---
 */

// --- 1. CONFIGURATION SETTINGS ---
// Easily edit your stream setup details here:
const CONFIG = {
    // Countdown Duration in Seconds (5 minutes = 300s, 10 minutes = 600s)
    countdownSeconds: 1800,

    // Custom Titles (uncomment to dynamically override HTML)
    streamerName: "X/i\D",
    streamTitle: "STREAM STARTING",
    transmissionText: "TRANSMISSION ENROUTE",

    // Social Media Handles
    bandlab: "bandlab.com/maoriboishido",
    instagram: "instagram.com/maoriboishido",
    kick: "kick.com/maoriboishido",
    youtube: "youtube.com/@maoriboishido",
    twitch: "twitch.tv/XIDMusic",
    rumble: "rumble.com/yaboishido",
    tiktok: "tiktok.com/@maoriboishido",

    // Debug Console Diagnostics Messages
    hudLogs: [
        "INITIALIZING CORE SYNC...",
        "ORBITAL STABILIZATION: OK",
        "SYNCING CORE EMISSION...",
        "LINK QUALITY: 99.8%",
        "TRANS-STREAM LOG ESTABLISHED",
        "UPDATING MATRIX COORDINATES...",
        "HOLOGRAPHIC ENCODER: ACTIVE",
        "GRID FREQUENCY: STABLE",
        "BROADCAST READY..."
    ]
};

// --- 2. UPDATE TEXT AND SOCIALS DYNAMICALLY ---
document.addEventListener("DOMContentLoaded", () => {
    // Populate social handles
    if (CONFIG.bandlab) document.getElementById("social-bandlab").textContent = CONFIG.bandlab;
    if (CONFIG.instagram) document.getElementById("social-instagram").textContent = CONFIG.instagram;
    if (CONFIG.kick) document.getElementById("social-kick").textContent = CONFIG.kick;
    if (CONFIG.youtube) document.getElementById("social-youtube").textContent = CONFIG.youtube;
    if (CONFIG.twitch) document.getElementById("social-twitch").textContent = CONFIG.twitch;
    if (CONFIG.rumble) document.getElementById("social-rumble").textContent = CONFIG.rumble;
    if (CONFIG.tiktok) document.getElementById("social-tiktok").textContent = CONFIG.tiktok;

    // Populate titles if custom config is active
    if (CONFIG.streamerName) {
        const sysId = document.querySelector(".top-left .hud-code");
        if (sysId) sysId.textContent = `SYS_ID: ${CONFIG.streamerName}`;
    }

    // Initialize Systems
    initParticleEngine();
    initCountdownTimer(CONFIG.countdownSeconds);
    initHUDDiagnostics();
});

// --- 3. CANVAS PARTICLE ENGINE (Floating Glowing Stardust) ---
function initParticleEngine() {
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 70;

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Particle Class
    class Particle {
        constructor() {
            this.reset();
            // Stagger initial Y position so particles don't all start from the bottom
            this.y = Math.random() * canvas.height;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 20;
            this.size = Math.random() * 3 + 0.8;
            this.speedY = -(Math.random() * 0.6 + 0.2); // Slowly move upwards
            this.speedX = (Math.random() * 0.4 - 0.2);   // Slight horizontal drift
            this.alpha = Math.random() * 0.5 + 0.1;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
            this.maxAlpha = Math.random() * 0.8 + 0.2;
            this.hue = Math.random() > 0.3 ? 275 : 190; // Mostly purple (275), some cyan (190) glow
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;

            // Twinkle / Pulse opacity
            this.alpha += this.fadeSpeed;
            if (this.alpha > this.maxAlpha || this.alpha < 0.1) {
                this.fadeSpeed = -this.fadeSpeed;
            }

            // Reset if out of bounds or opacity drops to zero
            if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.beginPath();

            // Create soft glowing circle
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.size * 2
            );
            gradient.addColorStop(0, `hsla(${this.hue}, 85%, 80%, ${this.alpha})`);
            gradient.addColorStop(0.4, `hsla(${this.hue}, 80%, 60%, ${this.alpha * 0.5})`);
            gradient.addColorStop(1, `hsla(${this.hue}, 80%, 50%, 0)`);

            ctx.fillStyle = gradient;
            ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Create initial particle set
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }
    animate();
}

// --- 4. COUNTDOWN TIMER & PROGRESS BAR ---
function initCountdownTimer(totalSeconds) {
    const timerDisplay = document.getElementById("countdown");
    const progressBar = document.getElementById("progress-bar");
    const streamTitle = document.querySelector(".main-title");

    let secondsLeft = totalSeconds;

    // Set progress bar transition duration to 1s to match interval
    progressBar.style.transition = "width 1s linear";

    function updateTimer() {
        // Calculate minutes and seconds
        const minutes = Math.floor(secondsLeft / 60);
        const seconds = secondsLeft % 60;

        // Format display
        const displayMinutes = String(minutes).padStart(2, '0');
        const displaySeconds = String(seconds).padStart(2, '0');
        timerDisplay.textContent = `${displayMinutes}:${displaySeconds}`;

        // Update Progress Bar
        const percentage = (secondsLeft / totalSeconds) * 100;
        progressBar.style.width = `${percentage}%`;

        // Handle timer expiration
        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = "READY";
            timerDisplay.style.color = "#00ffcc";
            timerDisplay.style.textShadow = "0 0 15px #00ffcc";

            // Update Title
            streamTitle.textContent = "STREAM ACTIVE";
            streamTitle.setAttribute("data-text", "STREAM ACTIVE");
            streamTitle.style.textShadow = "0 0 15px #00ffcc, 0 0 30px #00ffcc";

            // Pulse progress bar green
            progressBar.style.width = "100%";
            progressBar.style.background = "#00ffcc";
            progressBar.style.boxShadow = "0 0 15px #00ffcc";
            return;
        }

        secondsLeft--;
    }

    // Run initial update and set interval
    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
}

// --- 5. DYNAMIC HUD EFFECTS ---
function initHUDDiagnostics() {
    const coordsDisplay = document.getElementById("coords-display");
    const debugConsole = document.getElementById("hud-debug-console");

    // Coordinate Drift Logic
    let baseLat = 45.1092;
    let baseLng = 12.3571;
    let time = 0;

    function driftCoordinates() {
        time += 0.05;
        // Subtle drift using trigonometry to keep coords changing realistically
        const driftLat = (Math.sin(time) * 0.0025).toFixed(4);
        const driftLng = (Math.cos(time * 0.8) * 0.0025).toFixed(4);

        const currentLat = (baseLat + parseFloat(driftLat)).toFixed(4);
        const currentLng = (baseLng + parseFloat(driftLng)).toFixed(4);

        coordsDisplay.textContent = `${currentLat} N, ${currentLng} E`;
    }

    // Run coordinate drift every 200ms
    setInterval(driftCoordinates, 200);

    // Typing Diagnostics Console Logic
    let logIndex = 0;

    function typeConsoleLog() {
        const text = CONFIG.hudLogs[logIndex];
        let charIndex = 0;
        debugConsole.textContent = "";

        function typeChar() {
            if (charIndex < text.length) {
                debugConsole.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 40); // 40ms typing speed
            }
        }

        typeChar();

        // Cycle log messages
        logIndex = (logIndex + 1) % CONFIG.hudLogs.length;
    }

    // Run typing diagnostics immediately, and cycle every 5 seconds
    typeConsoleLog();
    setInterval(typeConsoleLog, 5000);
}
