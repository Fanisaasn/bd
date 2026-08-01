const pinModal = document.getElementById('pinModal');
const content = document.getElementById('content');
const pinDots = Array.from(document.querySelectorAll('.pin-dot'));
const errorText = document.getElementById('errorText');
const okBtn = document.getElementById('okBtn');
const clearBtn = document.getElementById('clearBtn');
const cake = document.getElementById('cake');
const candleList = document.getElementById('candleList');
const message = document.getElementById('message');
const blowBtn = document.getElementById('blowBtn');
const openLetterBtn = document.getElementById('openLetterBtn');
const letterCard = document.getElementById('letterCard');
const wishText = document.getElementById('wishText');
const correctPin = '0208';
const maxCandles = 5;
let pin = '';
let candleCount = 0;

function renderPin() {
    pinDots.forEach((dot, index) => {
        dot.classList.toggle('filled', index < pin.length);
    });
}

function resetPin() {
    pin = '';
    renderPin();
    errorText.textContent = '';
}

function openContent() {
    pinModal.classList.add('hidden');
    content.classList.remove('hidden');
}

document.querySelectorAll('.num-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.dataset.value;

        if (value) {
            if (pin.length < 4) {
                pin += value;
                renderPin();
            }
        }
    });
});

clearBtn.addEventListener('click', () => {
    if (pin.length > 0) {
        pin = pin.slice(0, -1);
        renderPin();
        errorText.textContent = '';
    }
});

okBtn.addEventListener('click', () => {
    if (pin.length < 4) {
        errorText.textContent = 'PIN 还未填写完整。';
        return;
    }

    if (pin === correctPin) {
        openContent();
    } else {
        pinModal.classList.remove('shake');
        void pinModal.offsetWidth;
        pinModal.classList.add('shake');
        errorText.textContent = 'PIN 错误，请重试。';
        resetPin();
    }
});

function addCandle() {
    if (candleCount >= maxCandles) return;

    candleCount += 1;
    const candle = document.createElement('div');
    candle.className = 'candle';

    const positions = [
        { left: 42, top: 12 },
        { left: 96, top: 10 },
        { left: 150, top: 12 },
        { left: 72, top: 0 },
        { left: 126, top: -2 }
    ];

    const pos = positions[candleCount - 1];
    candle.style.left = `${pos.left}px`;
    candle.style.top = `${pos.top}px`;
    candleList.appendChild(candle);

    if (candleCount < maxCandles) {
        wishText.classList.add('hidden');
        if (blowBtn) blowBtn.classList.add('hidden');
        if (openLetterBtn) openLetterBtn.classList.add('hidden');
        message.textContent = `蜡烛 ${candleCount}/${maxCandles} 已点亮！`;
    } else {
        wishText.classList.remove('hidden');
        if (blowBtn) blowBtn.classList.add('hidden');
        if (openLetterBtn) openLetterBtn.classList.add('hidden');
        message.textContent = '所有蜡烛都已经点亮了！';

        setTimeout(() => {
            if (blowBtn) blowBtn.classList.remove('hidden');
        }, 2000);
    }
}

function blowCandles() {
    blowBtn.classList.add('hidden');
    message.textContent = '蜡烛熄灭了...';

    const candles = Array.from(candleList.querySelectorAll('.candle'));
    candles.forEach((candle, index) => {
        setTimeout(() => {
            candle.classList.add('blown');
        }, index * 120);
    });

    setTimeout(() => {
        message.textContent = '太棒了！现在可以打开生日信了。';
        if (openLetterBtn) openLetterBtn.classList.remove('hidden');
    }, 1200);
}

cake.addEventListener('click', addCandle);
blowBtn.addEventListener('click', blowCandles);

openLetterBtn.addEventListener('click', () => {
    window.location.href = 'letter.html';
});
