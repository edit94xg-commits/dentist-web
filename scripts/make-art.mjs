// Generates the original placeholder illustrations. Replace them with licensed photos for a real clinic.
import { writeFileSync } from "node:fs";

const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const circle = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const save = (name, w, h, body) => writeFileSync(`public/images/${name}.svg`, svg(w, h, body));

function person(x, y, s, { skin, hair, top, long = false, collar = "#fff" }) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
${long ? path("M-112-20C-118-175 118-175 112-20L124 130H-124Z", hair) : ""}
${path("M-190 330C-190 170-105 118 0 118S190 170 190 330Z", top)}
${rect(-34, 60, 68, 80, skin, 30)}${path("M-44 122L0 176 44 122 24 112 0 138-24 112Z", collar)}
<ellipse cx="0" cy="-5" rx="88" ry="100" fill="${skin}"/>
${path("M-92-20C-100-140 96-150 94-18C60-30 30-58 12-86C-14-48-56-26-92-20Z", hair)}
${circle(-32, 0, 7, "#22232b")}${circle(32, 0, 7, "#22232b")}
${path("M-36 38Q0 76 36 38Z", "#fff", 'stroke="#8a3f3f" stroke-width="5" stroke-linejoin="round"')}
</g>`;
}

save("premium-hero", 640, 760, rect(0, 0, 640, 760, "#b9d4ee") + circle(320, 310, 230, "#d8e8f7") + person(320, 420, 1.55, { skin: "#c98e68", hair: "#1d1a22", top: "#0b1f3a", long: true }));
save("doctor-a", 600, 720, rect(0, 0, 600, 720, "#b9d4ee") + person(300, 390, 1.45, { skin: "#a86f4c", hair: "#17151a", top: "#0b1f3a" }));
save("doctor-b", 600, 720, rect(0, 0, 600, 720, "#d9d4cb") + person(300, 390, 1.45, { skin: "#e0ac84", hair: "#4a2f22", top: "#24466e", long: true }));
save("doctor-c", 600, 720, rect(0, 0, 600, 720, "#cfe0e4") + person(300, 390, 1.45, { skin: "#8d5a3b", hair: "#241a17", top: "#1d4ed8" }));
save("family-dentist", 600, 600, rect(0, 0, 600, 600, "#7dd3fc") + person(300, 300, 1.35, { skin: "#b97f5a", hair: "#2a1c17", top: "#0369a1" }));
save("family-hero", 1200, 560,
  rect(0, 0, 1200, 560, "#bfe6fb") + circle(1030, 120, 70, "#fff3b0") + path("M0 430Q300 350 600 430T1200 410V560H0Z", "#7dd3fc") +
  person(290, 270, 0.95, { skin: "#c98e68", hair: "#c9ccd4", top: "#12344d" }) +
  person(900, 260, 1, { skin: "#b97f5a", hair: "#221a1a", top: "#0369a1", long: true }) +
  person(600, 370, 0.7, { skin: "#c08761", hair: "#221a1a", top: "#f59e0b" }));

const windowArch = (x, y, w, h) => path(`M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`, "#fff6de") + path(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.55}H${x + w}`, "none", 'stroke="#cbb99a" stroke-width="8"');
const plant = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[-60, -30, 0, 30, 60].map((a) => `<ellipse cx="0" cy="-95" rx="24" ry="80" fill="#6f7a5c" transform="rotate(${a})"/>`).join("")}${path("M-52 0H52L38 92H-38Z", "#a8917a")}</g>`;
const chair = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-20, 60, 40, 90, "#8b95a5")}${rect(-90, 140, 180, 24, "#8b95a5", 12)}${path("M-190 30Q-190 0-160 0H20L90-120Q105-145 135-135L160-120Q170-110 162-95L70 62Q58 80 35 80H-160Q-190 80-190 50Z", c)}<path d="M150-130Q200-230 90-250" fill="none" stroke="#8b95a5" stroke-width="12"/>${circle(84, -250, 34, "#fdf3c4")}</g>`;

save("minimal-hero", 1600, 800, rect(0, 0, 1600, 800, "#e6dac6") + rect(0, 620, 1600, 180, "#cbb99a") + windowArch(560, 90, 480, 530) + path("M580 620L300 800H760L880 620Z", "#efe6d5") + plant(300, 530, 1.5) + chair(1230, 520, 1.1, "#faf6ee") + circle(230, 170, 60, "#d4a373"));
save("premium-interior", 1200, 600, rect(0, 0, 1200, 600, "#f5f3f0") + rect(0, 470, 1200, 130, "#dcd9d3") + [80, 320].map((x) => rect(x, 60, 200, 340, "#b9d4ee", 100)).join("") + chair(850, 320, 1.15, "#0b1f3a") + plant(650, 385, 0.9));
save("advanced-hero", 800, 600, rect(0, 0, 800, 600, "#1c2a4d") + rect(0, 460, 800, 140, "#26365f") + rect(470, 70, 260, 180, "#0b1226", 12) + path("M495 180Q540 90 600 150T705 130", "none", 'stroke="#93c5fd" stroke-width="7"') + rect(495, 205, 120, 10, "#3b82f6", 5) + chair(330, 330, 1.35, "#3b82f6"));

const tooth = (x, y, w, h, fill, rot = 0) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${rect(x, y, w, h, fill, w * 0.35)}</g>`;
for (const [name, colors, tilts] of [
  ["shade-before", "#d9c58c", [0, 0, 0, 0, 0, 0]],
  ["shade-after", "#fbf8ee", [0, 0, 0, 0, 0, 0]],
  ["align-before", "#f1ead6", [-9, 13, -6, 8, -14, 7]],
  ["align-after", "#f1ead6", [0, 0, 0, 0, 0, 0]],
]) {
  save(name, 600, 450, rect(0, 0, 600, 450, "#c9967c") + path("M60 225Q300 40 540 225Q300 420 60 225Z", "#5b2327") +
    tilts.map((t, i) => tooth(120 + i * 61, 150 + (t && i % 2 ? 9 : 0), 56, i === 2 || i === 3 ? 92 : 80, colors, t)).join("") +
    path("M60 225Q300 130 540 225Q500 130 300 110Q100 130 60 225Z", "#b5646a"));
}
