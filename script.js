const splash = document.getElementById("splash");
const splashText = document.getElementById("splashText");
const speed = 0.01;

function animate(time) {
    const wave = (Math.sin(time * speed) + 1) / 2;
    const scale = 1 + wave * 0.15;

    splash.style.setProperty("--scale", scale);
    requestAnimationFrame(animate);
}

const splashes = ['Always worth it!','Now with 100% more Maxims!','Sponsored by G.F. Abela!','Better every day!','Debo was here','Xummiemu approved!','NOT affiliated with servizz.gov!',"We're going to Kemmuna!"]
splashText.innerText = splashes[Math.floor(Math.random() * splashes.length)];

requestAnimationFrame(animate);