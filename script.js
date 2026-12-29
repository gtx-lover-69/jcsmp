const splash = document.getElementById("splash");
const splashText = document.getElementById("splashText");
const speed = 0.01;

function animate(time) {
    const wave = (Math.sin(time * speed) + 1) / 2;
    const scale = 1 + wave * 0.15;

    splash.style.setProperty("--scale", scale);
    requestAnimationFrame(animate);
}

const splashes = ['Always worth it!','Now with 100% more Maxims!','Sponsored by G.F. Abela!','Better every day!','Debo was here','Xummiemu approved!','NOT affiliated with servizz.gov!',"We're going to Kemmuna!",'Thirty Two!','Open Source!']
splashText.innerText = splashes[Math.floor(Math.random() * splashes.length)];
if (splashText.innerText == "Open Source!") {
    splashText.innerHTML = "<a href='https://github.com/gtx-lover-69/jcsmp/' style='font-size: 1.1em; color: #FFFF55; font-weight: normal;'>Open Source!</a>"
}

requestAnimationFrame(animate);

const pc = document.getElementById('playercount');
const pingu = document.getElementById('pingdisplayer');

async function updateStatus() {
    try {
        const r = await fetch("https://api.mcstatus.io/v2/status/java/play.jcsmp.net");
        const s = await r.json();

        if (!s.online) {
            pc.textContent = 'Server offline';
            pingu.src = "/assets/images/no_ping.png";
        } else if (s.players.online === 0) {
            pc.textContent = "Nobody's online...";
            pingu.src = "/assets/images/ping.png";
        } else {
            pc.textContent = `${s.players.online}/${s.players.max} players`;
            pingu.src = "/assets/images/ping.png";
        }
    } catch (err) {
        pc.textContent = 'Status unavailable';
        console.error('Status fetch failed:', err);
    }
}

updateStatus();
setInterval(updateStatus, 5000);

const ip = document.getElementById('ip');
const originalHTML = ip.innerHTML;
const ipText = ip.textContent;

ip.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(ipText);
        ip.innerHTML = '<b>Copied!</b>';
        ip.classList.add('copied');
        setTimeout(() => {
            ip.innerHTML = originalHTML;
            ip.classList.remove('copied');
        }, 1500);
    } catch (err) {
        console.error('Copy failed:', err);
    }
});

const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('form');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Form submission failed');
        }

        submitBtn.textContent = 'Thank you!';
    } catch (err) {
        console.error('Form submission failed:', err);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Try again';
    }
});