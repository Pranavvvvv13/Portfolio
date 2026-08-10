/**
 * Organic Flowing Background Animation
 * Replaces geometric 3D wireframe graphics with soft, layered fluid organic shapes,
 * bezier curves, and flowing blobs in brand coral (#D85A30) and earth tones (#E8D5C4, #D4A574, #B8927D).
 */

(function () {
    'use strict';

    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Pointer Parallax Tracking
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    window.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    }, { passive: true });

    let scrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    }, { passive: true });

    // Organic Fluid Blobs Data
    const blobs = [
        {
            xRatio: 0.15,
            yRatio: 0.20,
            radiusX: 280,
            radiusY: 220,
            color: 'rgba(216, 90, 48, 0.14)', // Brand Coral
            speed: 0.0006,
            phase: 0
        },
        {
            xRatio: 0.85,
            yRatio: 0.30,
            radiusX: 320,
            radiusY: 260,
            color: 'rgba(232, 213, 196, 0.35)', // Soft Beige
            speed: 0.0005,
            phase: 1.5
        },
        {
            xRatio: 0.30,
            yRatio: 0.70,
            radiusX: 340,
            radiusY: 280,
            color: 'rgba(212, 165, 116, 0.20)', // Warm Tan
            speed: 0.0004,
            phase: 3.0
        },
        {
            xRatio: 0.75,
            yRatio: 0.80,
            radiusX: 290,
            radiusY: 240,
            color: 'rgba(184, 146, 125, 0.18)', // Muted Brown
            speed: 0.0007,
            phase: 4.5
        },
        {
            xRatio: 0.50,
            yRatio: 0.45,
            radiusX: 240,
            radiusY: 200,
            color: 'rgba(216, 90, 48, 0.08)', // Soft Coral Core
            speed: 0.0008,
            phase: 2.2
        }
    ];

    let time = 0;

    function drawOrganicShape(ctx, centerX, centerY, radiusX, radiusY, rotation, color) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);

        ctx.beginPath();
        // Render smooth 8-point organic blob contour using cubic beziers
        const points = 8;
        const step = (Math.PI * 2) / points;
        
        ctx.fillStyle = color;

        for (let i = 0; i < points; i++) {
            const angle = i * step;
            const variance = Math.sin(time * 0.0015 + i * 1.2) * 22;
            const rx = radiusX + variance;
            const ry = radiusY + Math.cos(time * 0.0012 + i * 0.8) * 20;

            const px = Math.cos(angle) * rx;
            const py = Math.sin(angle) * ry;

            if (i === 0) {
                ctx.moveTo(px, py);
            } else {
                const prevAngle = (i - 1) * step;
                const prevRx = radiusX + Math.sin(time * 0.0015 + (i - 1) * 1.2) * 22;
                const prevRy = radiusY + Math.cos(time * 0.0012 + (i - 1) * 0.8) * 20;
                const prevPx = Math.cos(prevAngle) * prevRx;
                const prevPy = Math.sin(prevAngle) * prevRy;

                const cp1x = prevPx + (px - prevPx) * 0.5 - Math.sin(angle) * 30;
                const cp1y = prevPy + (py - prevPy) * 0.5 + Math.cos(angle) * 30;

                ctx.quadraticCurveTo(cp1x, cp1y, px, py);
            }
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function renderFlowingCurves(time) {
        ctx.save();
        ctx.lineWidth = 1.5;
        
        // Curve 1: Brand Coral Soft Ribbon
        ctx.strokeStyle = 'rgba(216, 90, 48, 0.15)';
        ctx.beginPath();
        ctx.moveTo(0, height * 0.25);
        ctx.bezierCurveTo(
            width * 0.3, height * 0.1 + Math.sin(time * 0.0008) * 40,
            width * 0.7, height * 0.4 + Math.cos(time * 0.0006) * 40,
            width, height * 0.2
        );
        ctx.stroke();

        // Curve 2: Tan Natural Flow Curve
        ctx.strokeStyle = 'rgba(212, 165, 116, 0.18)';
        ctx.beginPath();
        ctx.moveTo(0, height * 0.65);
        ctx.bezierCurveTo(
            width * 0.4, height * 0.8 + Math.cos(time * 0.0007) * 35,
            width * 0.8, height * 0.5 + Math.sin(time * 0.0005) * 35,
            width, height * 0.75
        );
        ctx.stroke();

        ctx.restore();
    }

    function animate() {
        time += 16;

        // Smooth mouse parallax damping
        mouseX += (targetMouseX - mouseX) * 0.03;
        mouseY += (targetMouseY - mouseY) * 0.03;

        ctx.clearRect(0, 0, width, height);

        // Render organic background blobs
        blobs.forEach((blob) => {
            const parallaxX = (mouseX - width / 2) * (blob.xRatio * 0.05);
            const parallaxY = (mouseY - height / 2) * (blob.yRatio * 0.05) - scrollY * 0.15;

            const floatX = Math.sin(time * blob.speed + blob.phase) * 35;
            const floatY = Math.cos(time * blob.speed * 0.8 + blob.phase) * 35;

            const cx = width * blob.xRatio + floatX + parallaxX;
            const cy = height * blob.yRatio + floatY + parallaxY;
            const rotation = Math.sin(time * 0.0003 + blob.phase) * 0.2;

            drawOrganicShape(ctx, cx, cy, blob.radiusX, blob.radiusY, rotation, blob.color);
        });

        // Render flowing curved accents
        renderFlowingCurves(time);

        requestAnimationFrame(animate);
    }

    animate();

})();
