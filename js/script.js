(function () {
    'use strict';

    // ===== PIXEL ART SPRITE RENDERER =====

    function makeGrid(w, h) {
        var grid = [];
        for (var y = 0; y < h; y++) {
            var row = [];
            for (var x = 0; x < w; x++) row.push(null);
            grid.push(row);
        }
        return grid;
    }

    function gFill(g, x, y, w, h, color) {
        for (var dy = 0; dy < h; dy++)
            for (var dx = 0; dx < w; dx++) {
                var px = x + dx, py = y + dy;
                if (py >= 0 && py < g.length && px >= 0 && px < g[0].length)
                    g[py][px] = color;
            }
    }

    function gCircle(g, cx, cy, r, color) {
        for (var y = 0; y < g.length; y++)
            for (var x = 0; x < g[0].length; x++) {
                var dx = (x + 0.5) - cx, dy = (y + 0.5) - cy;
                if (dx * dx + dy * dy <= r * r) g[y][x] = color;
            }
    }

    function gPx(g, x, y, c) {
        if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = c;
    }

    function gOutline(g, color) {
        var h = g.length, w = g[0].length, marks = [];
        for (var y = 0; y < h; y++)
            for (var x = 0; x < w; x++)
                if (g[y][x] !== null) {
                    if (y === 0 || g[y - 1][x] === null ||
                        y === h - 1 || g[y + 1][x] === null ||
                        x === 0 || g[y][x - 1] === null ||
                        x === w - 1 || g[y][x + 1] === null)
                        marks.push([x, y]);
                }
        for (var i = 0; i < marks.length; i++)
            g[marks[i][1]][marks[i][0]] = color;
    }

    function gridToCanvas(g) {
        var h = g.length, w = g[0].length;
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var ctx = c.getContext('2d');
        for (var y = 0; y < h; y++)
            for (var x = 0; x < w; x++)
                if (g[y][x]) { ctx.fillStyle = g[y][x]; ctx.fillRect(x, y, 1, 1); }
        return c;
    }

    // ===== SPRITE DEFINITIONS =====

    var OL = '#1a0a00';

    function makeSunSprite() {
        var g = makeGrid(16, 16);
        var DK = '#D08010', MD = '#F0A020', LT = '#FFD040', BR = '#FFEE80';

        gFill(g, 7, 0, 2, 4, MD);
        gFill(g, 7, 12, 2, 4, MD);
        gFill(g, 0, 7, 4, 2, MD);
        gFill(g, 12, 7, 4, 2, MD);

        gPx(g, 3, 3, DK); gPx(g, 4, 4, MD);
        gPx(g, 12, 3, DK); gPx(g, 11, 4, MD);
        gPx(g, 3, 12, DK); gPx(g, 4, 11, MD);
        gPx(g, 12, 12, DK); gPx(g, 11, 11, MD);

        gCircle(g, 8, 8, 4.2, LT);
        gCircle(g, 7, 7, 2, BR);

        gPx(g, 10, 10, DK); gPx(g, 11, 9, DK);
        gPx(g, 9, 11, DK); gPx(g, 10, 9, MD);
        gPx(g, 9, 10, MD);

        gOutline(g, OL);
        return gridToCanvas(g);
    }

    function makeCanSprite() {
        var g = makeGrid(20, 16);
        var DK = '#486878', MD = '#6890A0', LT = '#88B0C0', HL = '#A8D0E0';

        gFill(g, 1, 6, 11, 9, MD);
        gFill(g, 2, 7, 9, 7, LT);
        gFill(g, 2, 7, 4, 3, HL);
        gFill(g, 8, 11, 2, 3, DK);

        gFill(g, 1, 9, 11, 1, DK);
        gFill(g, 1, 13, 11, 1, DK);

        gFill(g, 3, 3, 2, 4, MD);
        gFill(g, 8, 3, 2, 4, MD);
        gFill(g, 3, 2, 7, 2, LT);
        gFill(g, 4, 3, 5, 1, null);

        gFill(g, 12, 6, 4, 2, MD);

        gFill(g, 16, 4, 3, 5, DK);
        gPx(g, 17, 5, LT); gPx(g, 17, 7, LT);
        gPx(g, 18, 4, LT); gPx(g, 18, 6, LT);
        gPx(g, 16, 4, MD); gPx(g, 16, 8, MD);

        gOutline(g, OL);
        return gridToCanvas(g);
    }

    function renderSprites() {
        sunEl.appendChild(makeSunSprite());
        canEl.appendChild(makeCanSprite());
    }

    // ===== PIXEL FONT =====

    var FONT = {
        H: [
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]
        ],
        A: [
            [0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]
        ],
        P: [
            [1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0],
            [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0]
        ],
        Y: [
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0]
        ],
        M: [
            [1, 0, 0, 0, 1], [1, 1, 0, 1, 1], [1, 0, 1, 0, 1], [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1]
        ],
        O: [
            [0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 1, 1, 0]
        ],
        T: [
            [1, 1, 1, 1, 1], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 0, 1, 0, 0]
        ],
        E: [
            [1, 1, 1, 1, 1], [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 0],
            [1, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 1, 1, 1]
        ],
        R: [
            [1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0],
            [1, 0, 1, 0, 0], [1, 0, 0, 1, 0], [1, 0, 0, 0, 1]
        ],
        S: [
            [0, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 0], [0, 1, 1, 1, 0],
            [0, 0, 0, 0, 1], [1, 0, 0, 0, 1], [0, 1, 1, 1, 0]
        ],
        D: [
            [1, 1, 1, 1, 0], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 0]
        ],
        "'": [
            [1], [1], [0], [0], [0], [0], [0]
        ]
    };

    // ===== CONFIG =====

    var MESSAGE = "HAPPY\nMOTHER'S\nDAY";
    var LETTER_GAP = 1;
    var LINE_GAP = 2;
    var MAX_FLOWERS = 64;

    // ===== STATE =====

    var flowerImages = [];
    var sunDone = false;
    var waterDone = false;
    var clockDone = false;
    var animating = false;

    // ===== DOM =====

    var garden = document.getElementById('garden');
    var sunEl = document.getElementById('sun');
    var sunShine = document.getElementById('sun-shine');
    var canEl = document.getElementById('watering-can');
    var dropZone = document.getElementById('water-drops');
    var clockEl = document.getElementById('clock');
    var mound = document.getElementById('mound');
    var plant = document.getElementById('plant');
    var hint = document.getElementById('hint');
    var flowerMsg = document.getElementById('flower-message');
    var envelope = document.getElementById('envelope');
    var modal = document.getElementById('modal');
    var modalClose = document.getElementById('modal-close');
    var browserEl = document.getElementById('flower-browser');
    var browserImage = browserEl.querySelector('.browser-image');
    var browserLabel = browserEl.querySelector('.browser-label');
    var browserPrev = browserEl.querySelector('.browser-prev');
    var browserNext = browserEl.querySelector('.browser-next');
    var dropdownToggle = browserEl.querySelector('.dropdown-toggle');
    var dropdownText = browserEl.querySelector('.dropdown-text');
    var dropdownMenu = browserEl.querySelector('.dropdown-menu');
    var currentFlower = 1;

    // ===== INIT =====

    function init() {
        renderSprites();
        loadFlowers(function () {
            setBloomImage();
            sunEl.addEventListener('click', onSun);
            canEl.addEventListener('click', onWater);
            clockEl.addEventListener('click', onClock);
            envelope.addEventListener('click', openLetter);
            modalClose.addEventListener('click', closeLetter);
            modal.querySelector('.modal-backdrop').addEventListener('click', closeLetter);
        });
    }

    function loadFlowers(cb) {
        var checked = 0;
        for (var i = 1; i <= MAX_FLOWERS; i++) {
            (function (idx) {
                var img = new Image();
                img.onload = function () {
                    flowerImages.push('assets/flowers/flower-' + idx + '.png');
                    checked++;
                    if (checked >= MAX_FLOWERS) cb();
                };
                img.onerror = function () {
                    checked++;
                    if (checked >= MAX_FLOWERS) cb();
                };
                img.src = 'assets/flowers/flower-' + idx + '.png';
            })(i);
        }
    }

    function setBloomImage() {
        if (flowerImages.length > 0) {
            var bloom = plant.querySelector('.bloom');
            var pick = flowerImages[Math.floor(Math.random() * flowerImages.length)];
            bloom.style.backgroundImage = 'url(' + pick + ')';
            bloom.classList.add('has-image');
        }
    }

    // ===== HANDLERS =====

    function onSun() {
        if (sunDone || animating) return;
        animating = true;
        sunEl.classList.add('animating');
        sunShine.classList.add('active');
        mound.classList.add('warm');

        setTimeout(function () {
            sunShine.classList.remove('active');
            mound.classList.remove('warm');
            sunEl.classList.remove('animating');
            sunEl.classList.add('done');
            sunDone = true;
            animating = false;
            checkUnlock();
        }, 2000);
    }

    function onWater() {
        if (waterDone || animating) return;
        animating = true;
        canEl.classList.add('animating');

        setTimeout(function () {
            spawnDrops();
            mound.classList.add('wet');
        }, 600);

        setTimeout(function () {
            mound.classList.remove('wet');
            canEl.classList.remove('animating');
            canEl.classList.add('done');
            waterDone = true;
            animating = false;
            checkUnlock();
        }, 2800);
    }

    function spawnDrops() {
        var rect = mound.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var top = rect.top - 10;

        for (var i = 0; i < 18; i++) {
            (function (idx) {
                setTimeout(function () {
                    var drop = document.createElement('div');
                    drop.className = 'water-drop';
                    drop.style.left = (cx + (Math.random() - 0.5) * 50) + 'px';
                    drop.style.top = (top - 40 - Math.random() * 30) + 'px';
                    dropZone.appendChild(drop);
                    setTimeout(function () { drop.remove(); }, 750);
                }, idx * 70);
            })(i);
        }
    }

    function checkUnlock() {
        if (sunDone && waterDone) {
            clockEl.classList.remove('locked');
        }
    }

    function onClock() {
        if (clockDone || animating || clockEl.classList.contains('locked')) return;
        animating = true;
        hint.style.display = 'none';

        var rect = clockEl.getBoundingClientRect();
        clockEl.style.position = 'fixed';
        clockEl.style.top = rect.top + 'px';
        clockEl.style.left = rect.left + 'px';
        clockEl.style.right = 'auto';
        clockEl.style.bottom = 'auto';
        clockEl.style.zIndex = '60';
        clockEl.style.transition = 'top 0.9s ease-in-out, left 0.9s ease-in-out, transform 0.9s ease-in-out, opacity 0.5s ease';

        void clockEl.offsetHeight;

        var cw = clockEl.offsetWidth;
        var ch = clockEl.offsetHeight;
        clockEl.style.top = (window.innerHeight / 2 - ch / 2) + 'px';
        clockEl.style.left = (window.innerWidth / 2 - cw / 2) + 'px';
        clockEl.style.transform = 'scale(2)';

        setTimeout(function () {
            clockEl.querySelector('.minute').classList.add('spinning-fast');
            clockEl.querySelector('.hour').classList.add('spinning-slow');
        }, 900);

        setTimeout(function () {
            clockEl.style.transform = 'scale(0)';
            clockEl.style.opacity = '0';
        }, 2700);

        setTimeout(function () {
            clockEl.classList.add('done');
            clockDone = true;
            animating = false;
            beginGrowth();
        }, 3200);
    }

    // ===== FLOWER APPEAR =====

    function beginGrowth() {
        setTimeout(function () {
            plant.classList.add('growing');

            setTimeout(function () {
                startReveal();
            }, 800 + 3000);
        }, 500);
    }

    // ===== REVEAL =====

    function startReveal() {
        var msgH = buildFlowerMessage();

        flowerMsg.style.top = '28%';
        garden.classList.add('zoomed-out');

        var envelopeTop = Math.round(window.innerHeight * 0.28 + msgH * 0.5 + 68);
        envelope.style.top = envelopeTop + 'px';

        var browserTop = envelopeTop + 68;
        browserEl.style.top = browserTop + 'px';

        setTimeout(function () {
            flowerMsg.classList.add('visible');
            triggerFlowerPops();
        }, 900);

        setTimeout(function () {
            envelope.classList.add('visible');
        }, 2800);

        setTimeout(function () {
            initBrowser();
            browserEl.classList.add('visible');
        }, 3400);
    }

    // ===== FLOWER MESSAGE =====

    function buildFlowerMessage() {
        var lines = MESSAGE.split('\n');
        var lineWidths = [];
        var i, j, ch, glyph;

        for (i = 0; i < lines.length; i++) {
            var w = 0;
            for (j = 0; j < lines[i].length; j++) {
                ch = lines[i][j];
                if (ch === ' ') { w += 3; }
                else {
                    glyph = FONT[ch];
                    if (glyph) {
                        w += glyph[0].length;
                        if (j < lines[i].length - 1 && lines[i][j + 1] !== ' ')
                            w += LETTER_GAP;
                    }
                }
            }
            lineWidths.push(w);
        }

        var maxW = Math.max.apply(null, lineWidths);
        var totalH = lines.length * 7 + (lines.length - 1) * LINE_GAP;

        var vw = window.innerWidth;
        var vh = window.innerHeight;
        var fitW = Math.floor((vw * 0.92) / maxW);
        var fitH = Math.floor((vh * 0.50) / totalH);
        var cell = Math.max(4, Math.min(fitW, fitH));

        flowerMsg.style.gridTemplateColumns = 'repeat(' + maxW + ', ' + cell + 'px)';
        flowerMsg.style.gridTemplateRows = 'repeat(' + totalH + ', ' + cell + 'px)';

        var msgH = totalH * cell;

        var cells = [];
        var row = 0;

        for (i = 0; i < lines.length; i++) {
            var line = lines[i];
            var lw = lineWidths[i];
            var offset = Math.floor((maxW - lw) / 2);
            var col = offset;

            for (j = 0; j < line.length; j++) {
                ch = line[j];
                if (ch === ' ') { col += 3; continue; }
                glyph = FONT[ch];
                if (!glyph) continue;

                for (var r = 0; r < glyph.length; r++)
                    for (var c = 0; c < glyph[r].length; c++)
                        if (glyph[r][c]) cells.push({ row: row + r, col: col + c });

                col += glyph[0].length;
                if (j < line.length - 1 && line[j + 1] !== ' ')
                    col += LETTER_GAP;
            }
            row += 7 + LINE_GAP;
        }

        var shuffled = flowerImages.slice();
        for (i = shuffled.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1));
            var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
        }

        for (var k = 0; k < cells.length; k++) {
            var el = document.createElement('div');
            el.className = 'flower-cell';

            if (shuffled.length > 0) {
                el.style.backgroundImage = 'url(' + shuffled[k % shuffled.length] + ')';
            } else {
                el.classList.add('fallback');
            }

            el.style.gridColumn = String(cells[k].col + 1);
            el.style.gridRow = String(cells[k].row + 1);
            flowerMsg.appendChild(el);
        }

        return msgH;
    }

    function triggerFlowerPops() {
        var flowers = flowerMsg.querySelectorAll('.flower-cell');
        for (var i = 0; i < flowers.length; i++) {
            (function (el, delay) {
                setTimeout(function () { el.classList.add('pop'); }, delay);
            })(flowers[i], i * 6);
        }
    }

    // ===== FLOWER BROWSER =====

    function initBrowser() {
        for (var i = 1; i <= MAX_FLOWERS; i++) {
            var opt = document.createElement('div');
            opt.className = 'dropdown-option';
            opt.textContent = 'Orchid #' + i;
            opt.setAttribute('data-index', i);
            dropdownMenu.appendChild(opt);
        }
        showFlower(1);

        browserPrev.addEventListener('click', function () {
            showFlower(currentFlower <= 1 ? MAX_FLOWERS : currentFlower - 1);
        });
        browserNext.addEventListener('click', function () {
            showFlower(currentFlower >= MAX_FLOWERS ? 1 : currentFlower + 1);
        });
        dropdownToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('open');
        });
        dropdownMenu.addEventListener('click', function (e) {
            var opt = e.target.closest('.dropdown-option');
            if (opt) {
                showFlower(parseInt(opt.getAttribute('data-index')));
                dropdownMenu.classList.remove('open');
            }
        });
        document.addEventListener('click', function () {
            dropdownMenu.classList.remove('open');
        });
    }

    function showFlower(n) {
        currentFlower = n;
        browserImage.style.backgroundImage = 'url(assets/flowers/flower-' + n + '.png)';
        browserLabel.textContent = 'Orchid #' + n;
        dropdownText.textContent = 'Orchid #' + n;
        var opts = dropdownMenu.querySelectorAll('.dropdown-option');
        for (var i = 0; i < opts.length; i++) {
            opts[i].classList.toggle('selected', parseInt(opts[i].getAttribute('data-index')) === n);
        }
    }

    // ===== LETTER =====

    function openLetter() {
        modal.classList.add('visible');
    }

    function closeLetter() {
        modal.classList.remove('visible');
    }

    // ===== START =====

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
