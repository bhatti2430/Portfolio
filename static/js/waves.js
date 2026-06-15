/* ============================================================
   Flowing Wave Lines — Premium AI Background Animation
   Creates smooth abstract sine waves across the background
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("waveCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animId;
    let time = 0;

    const waves = [
        { color: "108, 99, 255", amplitude: 24, frequency: 0.008, speed: 0.3, yOffset: 0.25, opacity: 0.12 },
        { color: "0, 180, 216", amplitude: 18, frequency: 0.012, speed: 0.45, yOffset: 0.4, opacity: 0.10 },
        { color: "108, 99, 255", amplitude: 14, frequency: 0.006, speed: 0.2, yOffset: 0.55, opacity: 0.08 },
        { color: "130, 120, 255", amplitude: 20, frequency: 0.01, speed: 0.35, yOffset: 0.7, opacity: 0.09 },
        { color: "0, 212, 170", amplitude: 10, frequency: 0.015, speed: 0.5, yOffset: 0.85, opacity: 0.06 },
    ];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function drawWaves() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        waves.forEach((wave) => {
            ctx.beginPath();
            ctx.moveTo(0, h * wave.yOffset);

            for (let x = 0; x <= w; x += 2) {
                const y =
                    h * wave.yOffset +
                    Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude +
                    Math.sin(x * wave.frequency * 1.7 + time * wave.speed * 0.6) * (wave.amplitude * 0.5);
                ctx.lineTo(x, y);
            }

            ctx.strokeStyle = `rgba(${wave.color}, ${wave.opacity})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Second pass: softer glow beneath
            ctx.beginPath();
            ctx.moveTo(0, h * wave.yOffset);
            for (let x = 0; x <= w; x += 3) {
                const y =
                    h * wave.yOffset +
                    Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude +
                    Math.sin(x * wave.frequency * 1.7 + time * wave.speed * 0.6) * (wave.amplitude * 0.5);
                ctx.lineTo(x, y + 6);
            }
            ctx.strokeStyle = `rgba(${wave.color}, ${wave.opacity * 0.4})`;
            ctx.lineWidth = 6;
            ctx.stroke();
        });

        time += 0.008;
        animId = requestAnimationFrame(drawWaves);
    }

    drawWaves();

    window.addEventListener("beforeunload", () => {
        if (animId) cancelAnimationFrame(animId);
    });
});