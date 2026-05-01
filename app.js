// LoremGen — Text Generator
const WORDS = {
    lorem: 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' '),
    hipster: 'artisan vinyl craft beer pour-over aesthetic taxidermy selfies sustainable heirloom kinfolk brooklyn kombucha cliche vegan flexitarian umami gluten-free organic farm-to-table gastropub cold-pressed retro fixie chambray lomo trust fund slow-carb chillwave literally messenger bag tote ethical pug wolf banjo cronut bicycle rights'.split(' '),
    tech: 'algorithm microservice container kubernetes docker serverless blockchain neural network tensor gradient epoch pipeline deployment integration scalable distributed cloud native framework module lifecycle asynchronous parallel cache buffer latency throughput bandwidth cluster orchestration protocol encryption authentication endpoint webhook metrics monitoring observability resilience fault-tolerant zero-downtime'.split(' '),
    pirate: 'ahoy matey avast ye scallywag buccaneer treasure plunder sail anchor compass parrot rum barrel cannon sword cutlass island horizon storm wave captain crew deck mast bow stern port starboard booty doubloon jolly roger flag sail wind tide reef shark whale kraken voyage adventure bounty mutiny plank walk'.split(' '),
};

function randomWord(style) { const w = WORDS[style]; return w[Math.floor(Math.random() * w.length)]; }
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function genSentence(style) {
    const len = 8 + Math.floor(Math.random() * 12);
    const words = Array.from({length: len}, () => randomWord(style));
    words[0] = capitalize(words[0]);
    return words.join(' ') + '.';
}

function genParagraph(style) {
    const count = 3 + Math.floor(Math.random() * 4);
    return Array.from({length: count}, () => genSentence(style)).join(' ');
}

function generate() {
    const type = document.getElementById('type').value;
    const count = Math.min(50, Math.max(1, +document.getElementById('count').value || 3));
    const style = document.getElementById('style').value;
    const wrap = document.getElementById('wrap').value;
    let result = '';

    if (type === 'paragraphs') {
        const paras = Array.from({length: count}, () => genParagraph(style));
        result = wrap === 'p' ? paras.map(p => `<p>${p}</p>`).join('\n\n') : wrap === 'div' ? paras.map(p => `<div>${p}</div>`).join('\n\n') : paras.join('\n\n');
    } else if (type === 'sentences') {
        result = Array.from({length: count}, () => genSentence(style)).join(' ');
    } else if (type === 'words') {
        result = Array.from({length: count}, () => randomWord(style)).join(' ');
    } else if (type === 'list') {
        const items = Array.from({length: count}, () => capitalize(randomWord(style)) + ' ' + Array.from({length: 3 + Math.floor(Math.random() * 5)}, () => randomWord(style)).join(' '));
        result = wrap !== 'none' ? `<ul>\n${items.map(i => `  <li>${i}</li>`).join('\n')}\n</ul>` : items.map((i, n) => `${n + 1}. ${i}`).join('\n');
    }

    document.getElementById('output').textContent = result;
    document.getElementById('word-count').textContent = `${result.split(/\s+/).length} words · ${result.length} chars`;
}

function copyOutput() {
    navigator.clipboard.writeText(document.getElementById('output').textContent);
}

document.addEventListener('DOMContentLoaded', generate);
