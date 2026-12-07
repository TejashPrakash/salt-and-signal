export function formatLine(text) {
    return text.trim().replace(/\s+/g, ' ');
}

const textEl = document.getElementById('dialogue-text');
const nameEl = document.getElementById('speaker-name');
let dialogueTimeout;

export function showDialogue(text, speaker = 'KEEPER') {
    clearTimeout(dialogueTimeout);
    nameEl.innerText = speaker;
    textEl.innerHTML = '';
    
    const chars = text.split('');
    chars.forEach((char, i) => {
        const span = document.createElement('span');
        span.innerText = char;
        span.className = 'typewriter-char';
        span.style.animationDelay = `${i * 0.03}s`;
        textEl.appendChild(span);
    });
    
    // Play a tiny click sound for each character? Maybe too much.
    // We'll play one sound at the start.
    playBeep(440, 0.05);
}

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export function playBeep(freq = 440, duration = 0.1, type = 'sine') {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}
