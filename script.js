const canvas = document.getElementById('world');
const ctx = canvas.getContext('2d');
const music = document.getElementById('music');

let w, h, ground;
let frame = 0;
let section = 0;

// Characters
const t = { x: 100, heart: 0 };
const d = { x: 2400, visible: false, heart: 0 };
const light = { x: 2400, i: 0 };

// Resize
function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    ground = h * 0.7;
}
addEventListener('resize', resize);
resize();

// Draw character
function drawMan(p) {
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(p.x, ground - 60);
    ctx.lineTo(p.x, ground - 100);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(p.x, ground - 112, 10, 0, Math.PI * 2);
    ctx.stroke();

    if (p.heart) {
        ctx.fillStyle = "red";
        ctx.font = "14px Arial";
        ctx.fillText("❤", p.x - 5, ground - 120);
    }
}

// Animation loop
function loop() {
    frame++;

    if (section === 1) { t.x += 1; if (t.x > 800) section = 2; }
    else if (section === 2) { light.i += 0.01; t.x += 2; if (t.x > 2000) section = 3; }
    else if (section === 3) { light.i -= 0.02; d.visible = true; if (light.i <= 0) section = 4; }
    else if (section === 4) { t.x += 1; d.x -= 1; if (Math.abs(t.x - d.x) < 40) section = 5; }
    else if (section === 5) { t.heart += 0.01; if (t.heart >= 1) section = 6; }
    else if (section === 6) { t.x += 2; d.x = t.x - 30; if (t.x > 4000) section = 7; }
    else if (section === 8) {
        t.heart = 1;
        d.heart = 1;
        t.x += 1.5;
        d.x = t.x - 30;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(-t.x + w * 0.3, 0);

    if (light.i > 0) {
        const grd = ctx.createRadialGradient(light.x, ground - 80, 10, light.x, ground - 80, 300);
        grd.addColorStop(0, `rgba(255,220,150,${light.i})`);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(light.x - 300, ground - 400, 600, 600);
    }

    drawMan(t);
    if (d.visible) drawMan(d);

    ctx.restore();
    requestAnimationFrame(loop);
}

// ===== OFFICIAL DATE (EXTRA PROFISSIONAL) =====
function setOfficialDate() {
    const now = new Date();
    const options = {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };

    const formatted = now.toLocaleString('pt-PT', options);
    localStorage.setItem("officialMoment", formatted);
    document.getElementById("officialDate").innerText = formatted;
}

// Load saved date if exists
const savedMoment = localStorage.getItem("officialMoment");
if (savedMoment) {
    document.getElementById("officialDate").innerText = savedMoment;
}

// ===== UI HANDLERS =====
document.getElementById("startBtn").onclick = () => {
    document.getElementById("start").classList.remove("visible");
    document.getElementById("nameBox").classList.add("visible");
    music.play();
    document.documentElement.requestFullscreen?.();
};

document.getElementById("saveNameBtn").onclick = () => {
    const name = document.getElementById("nameInput").value || "Ela";
    localStorage.setItem("girl", name);

    document.getElementById("girlName").innerText = name;
    document.getElementById("girlSign").innerText = name;

    document.getElementById("nameBox").classList.remove("visible");
    section = 1;
    loop();
};

document.getElementById("yesBtn").onclick = () => {
    setOfficialDate();
    document.getElementById("question").classList.remove("visible");
    document.getElementById("certificateBox").classList.add("visible");
};

document.getElementById("noBtn").onclick = () => {
    alert("Não pensei que clicasses aqui 😔");
};

document.getElementById("finalizeBtn").onclick = () => {
    document.getElementById("certificateBox").classList.remove("visible");
    section = 8;
};