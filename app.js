document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Custom Interactive Glow Cursor Tracker
    const cursor = document.getElementById('custom-cursor');
    if (cursor) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        const ease = 0.08; // Easing factor

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            // Lerp algorithm for smooth lag-and-follow physics
            cursorX += (mouseX - cursorX) * ease;
            cursorY += (mouseY - cursorY) * ease;

            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Cursor scale up on hoverable elements
        const hoverables = document.querySelectorAll('a, button, select, input, [data-tilt], .timeline-node, .faq-question');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
        });
    }

    // 3. 3D Glass Card Tilt Effect (Interactive Perspective)
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const bounds = card.getBoundingClientRect();
            const mouseX = e.clientX - bounds.left;
            const mouseY = e.clientY - bounds.top;
            
            // Calculate tilt angle based on mouse percentage from card center
            const xPct = (mouseX / bounds.width - 0.5) * 24; // max 24deg Y rotation
            const yPct = (mouseY / bounds.height - 0.5) * -24; // max 24deg X rotation
            
            // Animate card transformations smoothly
            gsap.to(card, {
                transform: `perspective(1000px) rotateX(${yPct}deg) rotateY(${xPct}deg) translateY(-8px) scale(1.025)`,
                borderColor: 'rgba(6, 182, 212, 0.4)',
                boxShadow: '0 20px 45px rgba(6, 182, 212, 0.15), 0 0 20px rgba(139, 92, 246, 0.08)',
                duration: 0.3,
                overwrite: "auto"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
                borderColor: 'rgba(255, 255, 255, 0.07)',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto"
            });
        });
    });

    // 4. Navigation Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 5. Mobile Slide-out Navigation Panel
    const menuToggle = document.getElementById('menu-toggle-btn');
    const mobilePanel = document.getElementById('mobile-panel');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileClose = document.getElementById('mobile-close-btn');

    function toggleMobileMenu() {
        mobilePanel.classList.toggle('open');
        mobileOverlay.classList.toggle('active');
    }

    if (menuToggle && mobilePanel && mobileOverlay && mobileClose) {
        menuToggle.addEventListener('click', toggleMobileMenu);
        mobileClose.addEventListener('click', toggleMobileMenu);
        mobileOverlay.addEventListener('click', toggleMobileMenu);
    }
    window.toggleMobileMenu = toggleMobileMenu;

    // 6. Hero Section Particles System
    const particleCanvas = document.getElementById('particles-canvas');
    if (particleCanvas) {
        const ctx = particleCanvas.getContext('2d');
        let particles = [];
        const colors = ['#6366F1', '#06B6D4', '#8B5CF6'];

        function resizeCanvas() {
            const rect = particleCanvas.parentElement.getBoundingClientRect();
            particleCanvas.width = rect.width;
            particleCanvas.height = rect.height;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.size = Math.random() * 2.5 + 1.2;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.4 + 0.15;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function initParticles() {
            particles = [];
            const count = Math.min(60, Math.floor(particleCanvas.width / 20));
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }
        initParticles();
        window.addEventListener('resize', initParticles);

        function animateParticles() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // 7. Bruce Lee Multi-Sine Wavy Flows
    const waterCanvas = document.getElementById('water-canvas');
    if (waterCanvas) {
        const ctx = waterCanvas.getContext('2d');
        let offset = 0;
        
        function resizeWaterCanvas() {
            const parent = waterCanvas.parentElement;
            waterCanvas.width = parent.clientWidth;
            waterCanvas.height = parent.clientHeight;
        }
        resizeWaterCanvas();
        window.addEventListener('resize', resizeWaterCanvas);

        function drawWave(color, speedFactor, amplitude, freq, yOffset) {
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            
            const startX = waterCanvas.width * 0.05;
            const endX = waterCanvas.width * 0.95;
            const midY = waterCanvas.height * 0.62 + yOffset;
            
            ctx.moveTo(startX, midY);
            
            for (let x = startX; x <= endX; x += 10) {
                const relativeX = (x - startX) / (endX - startX);
                const wave = Math.sin(relativeX * Math.PI * freq + offset * speedFactor) * amplitude;
                ctx.lineTo(x, midY + wave);
            }
            
            ctx.stroke();
        }

        function animateWater() {
            ctx.clearRect(0, 0, waterCanvas.width, waterCanvas.height);
            
            // Draw three layered waveforms to mimic flowing fluid streams
            drawWave('rgba(6, 182, 212, 0.25)', 1.2, 16, 4.5, -6);
            drawWave('rgba(139, 92, 246, 0.2)', 0.8, 12, 3.8, 6);
            drawWave('rgba(79, 70, 229, 0.15)', 1.5, 20, 5.2, 0);
            
            offset += 0.025;
            requestAnimationFrame(animateWater);
        }
        animateWater();
    }

    // 8. Viewport Meta Tag Simulator
    const copyViewportBtn = document.getElementById('copy-viewport-btn');
    if (copyViewportBtn) {
        copyViewportBtn.addEventListener('click', () => {
            const code = `<meta name="viewport" content="width=device-width, initial-scale=1">`;
            navigator.clipboard.writeText(code).then(() => {
                const icon = copyViewportBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'check');
                    lucide.createIcons();
                    setTimeout(() => {
                        icon.setAttribute('data-lucide', 'copy');
                        lucide.createIcons();
                    }, 2000);
                }
            });
        });
    }

    const toggleWith = document.getElementById('toggle-viewport-with');
    const toggleWithout = document.getElementById('toggle-viewport-without');
    const phoneScreen = document.getElementById('phone-simulation-screen');

    if (toggleWith && toggleWithout && phoneScreen) {
        toggleWith.addEventListener('click', () => {
            toggleWith.classList.add('active');
            toggleWithout.classList.remove('active');
            phoneScreen.classList.remove('no-viewport');
            
            gsap.fromTo(phoneScreen, {opacity: 0, scale: 0.95}, {opacity: 1, scale: 1, duration: 0.4});
        });

        toggleWithout.addEventListener('click', () => {
            toggleWithout.classList.add('active');
            toggleWith.classList.remove('active');
            phoneScreen.classList.add('no-viewport');
            
            gsap.fromTo(phoneScreen, {opacity: 0}, {opacity: 1, duration: 0.4});
        });
    }

    // 9. Mobile First Pyramid Section hover explanation
    const pyramidLayers = document.querySelectorAll('.pyramid-layer');
    const explanationTitle = document.getElementById('pyramid-layer-title');
    const explanationBody = document.getElementById('pyramid-layer-body');

    if (pyramidLayers && explanationTitle && explanationBody) {
        pyramidLayers.forEach(layer => {
            layer.addEventListener('mouseenter', () => {
                const titleText = layer.querySelector('.pyramid-layer-label').textContent.trim();
                const descText = layer.getAttribute('data-desc');
                
                explanationTitle.textContent = titleText;
                explanationBody.textContent = descText;
                
                gsap.fromTo([explanationTitle, explanationBody], 
                    {opacity: 0, y: 5}, 
                    {opacity: 1, y: 0, duration: 0.3, stagger: 0.05}
                );
            });
        });
    }

    // 10. Breakpoints Timeline Section
    const timelineNodes = document.querySelectorAll('.timeline-node');
    const timelineProgress = document.getElementById('timeline-progress-bar');
    const mockViewport = document.getElementById('breakpoint-mock-card');
    const rulerDisplay = document.getElementById('ruler-display');
    const metaGrid = document.getElementById('breakpoint-meta-grid');

    const layoutDetails = {
        '320': {
            desc: 'Extreme compact widths. Fluid elements wrap completely vertically. Side paddings shrink down to minimal limits.',
            meta: '<strong>Stacked 1-column layout</strong><div>Sidebar hidden, navigation stacked in top hamburger drawer.</div>'
        },
        '480': {
            desc: 'Mobile Large screen widths. Spacing layout paddings increase, buttons shift to grid rows, font clamps expand slightly.',
            meta: '<strong>Mobile core layout</strong><div>Compact lists expand to horizontal cards.</div>'
        },
        '768': {
            desc: 'Tablet screen sizes. Elements double up: left side thumbnail wraps, columns group to double flex layouts.',
            meta: '<strong>2-Column Flex grid layout</strong><div>Navigation tabs shift to a horizontal top menu.</div>'
        },
        '1024': {
            desc: 'Laptop widescreen viewports. Side layouts split to show fixed layout bars. Layout cards align to standard 3-grid bounds.',
            meta: '<strong>3-Column CSS Grid layout</strong><div>Sidebar is permanently visible on left side.</div>'
        },
        '1440': {
            desc: 'Widescreen Desktop experiences. Ultra max widths constrain the page contents center. Large margins avoid stretching visual cards.',
            meta: '<strong>Max-Width Dashboard layout</strong><div>Widgets show dense metadata analytics grids.</div>'
        }
    };

    if (timelineNodes && timelineProgress && mockViewport && rulerDisplay && metaGrid) {
        function updateProgress() {
            const activeNodeIndex = Array.from(timelineNodes).findIndex(n => n.classList.contains('active'));
            const percent = (activeNodeIndex / (timelineNodes.length - 1)) * 100;
            timelineProgress.style.width = `${percent}%`;
        }
        updateProgress();

        timelineNodes.forEach(node => {
            node.addEventListener('click', () => {
                timelineNodes.forEach(n => n.classList.remove('active'));
                node.classList.add('active');
                
                updateProgress();
                
                const width = node.getAttribute('data-width');
                rulerDisplay.textContent = `Width: ${width}px`;
                
                mockViewport.style.maxWidth = `${width}px`;
                mockViewport.classList.add('glow');
                setTimeout(() => mockViewport.classList.remove('glow'), 500);

                const desc = mockViewport.querySelector('.timeline-card-desc');
                desc.textContent = layoutDetails[width].desc;
                metaGrid.innerHTML = layoutDetails[width].meta;

                gsap.fromTo(mockViewport.querySelector('.timeline-card-content'), 
                    {opacity: 0.6, scale: 0.98}, 
                    {opacity: 1, scale: 1, duration: 0.3}
                );
            });
        });
    }

    // 11. Flexbox Playground
    const flexDir = document.getElementById('flex-direction');
    const flexJustify = document.getElementById('justify-content');
    const flexAlign = document.getElementById('align-items');
    const flexGap = document.getElementById('flex-gap');
    const flexContainer = document.getElementById('flex-playground-container');

    function updateFlexPlayground() {
        if (flexContainer) {
            flexContainer.style.flexDirection = flexDir.value;
            flexContainer.style.justifyContent = flexJustify.value;
            flexContainer.style.alignItems = flexAlign.value;
            flexContainer.style.gap = flexGap.value;

            // Animate items on arrangement changes
            gsap.fromTo('.flex-demo-item', 
                {scale: 0.9, opacity: 0.8}, 
                {scale: 1, opacity: 1, duration: 0.3, stagger: 0.05, ease: "power2.out"}
            );
        }
    }

    if (flexDir && flexJustify && flexAlign && flexGap) {
        flexDir.addEventListener('change', updateFlexPlayground);
        flexJustify.addEventListener('change', updateFlexPlayground);
        flexAlign.addEventListener('change', updateFlexPlayground);
        flexGap.addEventListener('change', updateFlexPlayground);
        updateFlexPlayground();
    }

    // 12. CSS Grid Playground
    const colsSlider = document.getElementById('grid-cols-slider');
    const rowsSlider = document.getElementById('grid-rows-slider');
    const colsVal = document.getElementById('grid-cols-val');
    const rowsVal = document.getElementById('grid-rows-val');
    const autofitToggle = document.getElementById('grid-autofit');
    const gridStage = document.getElementById('grid-playground-stage');
    const gridCssCode = document.getElementById('grid-css-code');
    const copyGridBtn = document.getElementById('copy-grid-btn');

    function rebuildGrid() {
        if (!gridStage || !gridCssCode) return;
        
        const cols = parseInt(colsSlider.value);
        const rows = parseInt(rowsSlider.value);
        const isAutofit = autofitToggle.checked;

        colsVal.textContent = cols;
        rowsVal.textContent = rows;

        gridStage.innerHTML = '';

        let columnsRule = '';
        if (isAutofit) {
            columnsRule = `repeat(auto-fit, minmax(110px, 1fr))`;
        } else {
            columnsRule = `repeat(${cols}, 1fr)`;
        }
        
        const rowsRule = `repeat(${rows}, 1fr)`;
        const gapRule = `16px`;

        gridStage.style.display = 'grid';
        gridStage.style.gridTemplateColumns = columnsRule;
        gridStage.style.gridTemplateRows = rowsRule;
        gridStage.style.gridGap = gapRule;

        const totalItems = isAutofit ? 8 : cols * rows;
        for (let i = 1; i <= totalItems; i++) {
            const item = document.createElement('div');
            item.className = 'grid-demo-item';
            item.innerHTML = `${i} <span>Grid Box</span>`;
            gridStage.appendChild(item);
        }

        gridCssCode.innerHTML = `display: grid;
grid-template-columns: <span style="color:#06B6D4">${columnsRule}</span>;
grid-template-rows: <span style="color:#8B5CF6">${rowsRule}</span>;
grid-gap: <span style="color:#34D399">${gapRule}</span>;`;

        gsap.fromTo('.grid-demo-item', 
            {scale: 0.9, opacity: 0.8}, 
            {scale: 1, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out"}
        );
    }

    if (colsSlider && rowsSlider && autofitToggle) {
        colsSlider.addEventListener('input', rebuildGrid);
        rowsSlider.addEventListener('input', rebuildGrid);
        autofitToggle.addEventListener('change', rebuildGrid);
        rebuildGrid();
    }

    if (copyGridBtn && gridCssCode) {
        copyGridBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(gridCssCode.innerText).then(() => {
                const icon = copyGridBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'check');
                    lucide.createIcons();
                    setTimeout(() => {
                        icon.setAttribute('data-lucide', 'copy');
                        lucide.createIcons();
                    }, 2000);
                }
            });
        });
    }

    // 13. Fluid Typography clamp() Visualizer
    const clampMin = document.getElementById('clamp-min-slider');
    const clampFactor = document.getElementById('clamp-factor-slider');
    const clampMax = document.getElementById('clamp-max-slider');
    const viewportSim = document.getElementById('viewport-sim-slider');

    const lblMin = document.getElementById('lbl-c-min');
    const lblVal = document.getElementById('lbl-c-val');
    const lblMax = document.getElementById('lbl-c-max');

    const outMin = document.getElementById('clamp-min-val');
    const outFactor = document.getElementById('clamp-factor-val');
    const outMax = document.getElementById('clamp-max-val');
    const outViewport = document.getElementById('viewport-sim-val');

    const simulatedText = document.getElementById('clamp-text-output');
    const simulatedContainer = simulatedText ? simulatedText.parentElement : null;
    
    const trendPath = document.getElementById('graph-trend-line');
    const indicatorDot = document.getElementById('graph-indicator-dot');

    function calculateClamp() {
        if (!clampMin || !clampFactor || !clampMax || !viewportSim) return;

        const min = parseFloat(clampMin.value);
        const factor = parseFloat(clampFactor.value);
        const max = parseFloat(clampMax.value);
        const viewport = parseInt(viewportSim.value);

        outMin.textContent = `${min.toFixed(1)}rem`;
        outFactor.textContent = `${factor.toFixed(1)}vw`;
        outMax.textContent = `${max.toFixed(1)}rem`;
        outViewport.textContent = `${viewport}px`;

        lblMin.textContent = `${min.toFixed(2)}rem`;
        lblVal.textContent = `${factor.toFixed(2)}vw`;
        lblMax.textContent = `${max.toFixed(2)}rem`;

        if (simulatedContainer) {
            simulatedContainer.style.maxWidth = `${viewport}px`;
        }

        const baseRem = 16;
        const minPx = min * baseRem;
        const maxPx = max * baseRem;
        const factorPx = (viewport * factor) / 100;
        const finalFontSize = Math.max(minPx, Math.min(factorPx, maxPx));

        if (simulatedText) {
            simulatedText.style.fontSize = `${finalFontSize}px`;
            simulatedText.innerHTML = `font-size: ${finalFontSize.toFixed(1)}px`;
        }

        drawGraphCurve(minPx, factor, maxPx, viewport);
    }

    function drawGraphCurve(minPx, factor, maxPx, currentViewport) {
        if (!trendPath || !indicatorDot) return;
        
        const h = 150;
        const minViewport = 320;
        const maxViewport = 1440;
        
        let pathD = '';
        
        for (let xVal = minViewport; xVal <= maxViewport; xVal += 20) {
            const xPercent = (xVal - minViewport) / (maxViewport - minViewport);
            const xCoord = xPercent * 500;
            
            const scalePx = (xVal * factor) / 100;
            const sizePx = Math.max(minPx, Math.min(scalePx, maxPx));
            
            const yCoord = h - (sizePx / 80) * (h - 20);
            
            if (xVal === minViewport) {
                pathD += `M ${xCoord} ${yCoord}`;
            } else {
                pathD += ` L ${xCoord} ${yCoord}`;
            }
        }
        
        trendPath.setAttribute('d', pathD);
        
        const currentXPercent = (currentViewport - minViewport) / (maxViewport - minViewport);
        const currentScalePx = (currentViewport * factor) / 100;
        const currentSizePx = Math.max(minPx, Math.min(currentScalePx, maxPx));
        const currentYCoord = h - (currentSizePx / 80) * (h - 20);
        
        indicatorDot.setAttribute('cx', `${currentXPercent * 500}`);
        indicatorDot.setAttribute('cy', `${currentYCoord}`);
    }

    if (clampMin && clampFactor && clampMax && viewportSim) {
        clampMin.addEventListener('input', calculateClamp);
        clampFactor.addEventListener('input', calculateClamp);
        clampMax.addEventListener('input', calculateClamp);
        viewportSim.addEventListener('input', calculateClamp);
        calculateClamp();
    }

    // 14. Touch Target Zones Mockup Reach selectors
    const reachBtns = document.querySelectorAll('.reach-zone-btn');
    const easyZone = document.getElementById('path-easy');
    const stretchZone = document.getElementById('path-stretch');
    const hardZone = document.getElementById('path-hard');

    if (reachBtns && easyZone && stretchZone && hardZone) {
        reachBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                reachBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const zone = btn.getAttribute('data-zone');
                
                easyZone.style.opacity = '1';
                stretchZone.style.opacity = '1';
                hardZone.style.opacity = '1';

                if (zone === 'easy') {
                    stretchZone.style.opacity = '0.04';
                    hardZone.style.opacity = '0.04';
                } else if (zone === 'stretch') {
                    easyZone.style.opacity = '0.04';
                    hardZone.style.opacity = '0.04';
                } else if (zone === 'hard') {
                    easyZone.style.opacity = '0.04';
                    stretchZone.style.opacity = '0.04';
                }
            });
        });
    }

    // Canvas Confetti Celebration for Touch target optimal
    const optimalBtn = document.querySelector('.touch-demo-btn.optimal');
    const suboptimalBtn = document.querySelector('.touch-demo-btn.suboptimal');

    if (optimalBtn && window.confetti) {
        optimalBtn.addEventListener('click', (e) => {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.75 }
            });
        });
    }

    if (suboptimalBtn) {
        suboptimalBtn.addEventListener('click', () => {
            gsap.fromTo(suboptimalBtn, 
                {x: -8}, 
                {x: 0, ease: "elastic.out(1.1, 0.3)", duration: 0.7}
            );
        });
    }

    // 15. Scroll animated statistics counters
    const statsNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    function startCounting() {
        if (counted) return;
        counted = true;
        
        statsNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const duration = 2000;
            const stepTime = Math.abs(Math.floor(duration / target));
            
            const timer = setInterval(() => {
                current += 1;
                stat.textContent = `${current}%`;
                if (current >= target) {
                    stat.textContent = `${target}%`;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    const statsSection = document.getElementById('extras');
    if (statsSection && statsNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounting();
                }
            });
        }, { threshold: 0.15 });
        
        observer.observe(statsSection);
    }

    // 16. Testimonial Drag Slider physics
    const sliderContainer = document.getElementById('testimonial-slider');
    const track = document.getElementById('testimonial-track');

    if (sliderContainer && track) {
        let isDragging = false;
        let startX;
        let dragOffset = 0;

        sliderContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.pageX - dragOffset;
            sliderContainer.style.cursor = 'grabbing';
        });

        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            sliderContainer.style.cursor = 'grab';
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX;
            dragOffset = x - startX;
            
            const maxDrag = 0;
            const minDrag = - (track.clientWidth - sliderContainer.clientWidth);
            
            if (dragOffset > maxDrag) dragOffset = maxDrag;
            if (dragOffset < minDrag) dragOffset = minDrag;

            track.style.transform = `translateX(${dragOffset}px)`;
        });

        // Touch support
        sliderContainer.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].pageX - dragOffset;
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const x = e.touches[0].pageX;
            dragOffset = x - startX;
            
            const maxDrag = 0;
            const minDrag = - (track.clientWidth - sliderContainer.clientWidth);
            
            if (dragOffset > maxDrag) dragOffset = maxDrag;
            if (dragOffset < minDrag) dragOffset = minDrag;

            track.style.transform = `translateX(${dragOffset}px)`;
        });
    }

    // 17. FAQ Accordion panel collapse/expand
    const faqQuestions = document.querySelectorAll('.faq-question');

    if (faqQuestions) {
        faqQuestions.forEach(q => {
            q.addEventListener('click', () => {
                const item = q.parentElement;
                const isOpen = item.classList.contains('open');
                
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
                
                if (!isOpen) {
                    item.classList.add('open');
                }
            });
        });
    }

    // 18. Magnetic buttons and interactive links hover FX (GSAP based)
    const primaryButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    primaryButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.28,
                y: y * 0.28,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1.1, 0.3)"
            });
        });
    });

    const ctaBtn = document.getElementById('cta-get-started-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            if (window.confetti) {
                confetti({
                    particleCount: 160,
                    spread: 90,
                    origin: { y: 0.6 }
                });
            }
        });
    }

    // 19. GSAP Entrance Scroll Reveals & ScrollTrigger animations
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        // Hero translations
        gsap.from(".hero-left h1", {opacity: 0, y: 55, duration: 1.1, delay: 0.2, ease: "power4.out"});
        gsap.from(".hero-left p", {opacity: 0, y: 35, duration: 1.1, delay: 0.4, ease: "power4.out"});
        gsap.from(".hero-buttons", {opacity: 0, y: 25, duration: 1.1, delay: 0.6, ease: "power4.out"});
        gsap.from(".hero-right", {opacity: 0, scale: 0.92, duration: 1.3, delay: 0.3, ease: "power4.out"});

        // Principles transition
        gsap.from(".principle-card", {
            scrollTrigger: {
                trigger: "#principles",
                start: "top 85%"
            },
            opacity: 0,
            y: 45,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out"
        });

        // Water section transition
        gsap.from(".water-split-card", {
            scrollTrigger: {
                trigger: "#water",
                start: "top 85%"
            },
            opacity: 0,
            scale: 0.94,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out"
        });

        // Viewport section
        gsap.from(".code-showcase, .viewport-preview-column", {
            scrollTrigger: {
                trigger: "#viewport",
                start: "top 85%"
            },
            opacity: 0,
            y: 45,
            duration: 0.9,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Pyramid layer animations
        gsap.from(".pyramid-layer", {
            scrollTrigger: {
                trigger: "#pyramid",
                start: "top 85%"
            },
            opacity: 0,
            y: 40,
            rotationX: 45,
            duration: 0.9,
            stagger: 0.18,
            ease: "back.out(1.7)"
        });

        // Timeline breakpoint nodes
        gsap.from(".timeline-node", {
            scrollTrigger: {
                trigger: "#breakdowns",
                start: "top 85%"
            },
            opacity: 0,
            scale: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(2)"
        });

        // Playgrounds wrapper
        gsap.from("#playgrounds h3, .playground-container, .grid-playground-container", {
            scrollTrigger: {
                trigger: "#playgrounds",
                start: "top 85%"
            },
            opacity: 0,
            y: 35,
            duration: 0.85,
            stagger: 0.15,
            ease: "power3.out"
        });

        // Dashboard mockups
        gsap.from(".dashboard-mockup", {
            scrollTrigger: {
                trigger: "#architecture",
                start: "top 80%"
            },
            opacity: 0,
            y: 60,
            duration: 1.1,
            ease: "power4.out"
        });

        // Typo clamp visualizer
        gsap.from(".clamp-container", {
            scrollTrigger: {
                trigger: "#typography",
                start: "top 85%"
            },
            opacity: 0,
            y: 45,
            duration: 0.85,
            ease: "power3.out"
        });

        // Touch zones
        gsap.from(".touch-container", {
            scrollTrigger: {
                trigger: "#touch",
                start: "top 85%"
            },
            opacity: 0,
            y: 45,
            duration: 0.85,
            ease: "power3.out"
        });

        // FAQ elements
        gsap.from(".faq-item", {
            scrollTrigger: {
                trigger: ".faq-container",
                start: "top 90%"
            },
            opacity: 0,
            y: 25,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out"
        });

        // CTA Panel
        gsap.from(".cta-box", {
            scrollTrigger: {
                trigger: "#cta",
                start: "top 90%"
            },
            opacity: 0,
            scale: 0.94,
            duration: 0.9,
            ease: "power3.out"
        });
    }
});
