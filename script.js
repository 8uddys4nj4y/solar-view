const canvas = document.getElementById('solarSystem');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const planets = [
    { name: 'Mercury', radius: 4, distance: 50, color: 'gray', angle: 0, speed: 0.04 },
    { name: 'Venus', radius: 8, distance: 80, color: 'yellow', angle: 0, speed: 0.015 },
    { name: 'Earth', radius: 9, distance: 120, color: 'blue', angle: 0, speed: 0.01 },
    { name: 'Mars', radius: 6, distance: 160, color: 'red', angle: 0, speed: 0.008 },
    { name: 'Jupiter', radius: 20, distance: 220, color: 'orange', angle: 0, speed: 0.002 },
    { name: 'Saturn', radius: 18, distance: 300, color: 'gold', angle: 0, speed: 0.0016 },
    { name: 'Uranus', radius: 14, distance: 380, color: 'lightblue', angle: 0, speed: 0.001 },
    { name: 'Neptune', radius: 14, distance: 460, color: 'blue', angle: 0, speed: 0.0008 }
];

let camera = { x: 0, y: 0, zoom: 1 };

function drawSolarSystem() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);

    // Draw Sun
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fillStyle = 'yellow';
    ctx.fill();

    // Draw planets
    planets.forEach(planet => {
        planet.angle += planet.speed;
        const x = Math.cos(planet.angle) * planet.distance;
        const y = Math.sin(planet.angle) * planet.distance;

        ctx.beginPath();
        ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
        ctx.fillStyle = planet.color;
        ctx.fill();
    });

    ctx.restore();
    requestAnimationFrame(drawSolarSystem);
}

function goToPlanet(name) {
    const planet = planets.find(p => p.name === name);
    if (planet) {
        const x = Math.cos(planet.angle) * planet.distance;
        const y = Math.sin(planet.angle) * planet.distance;
        camera.x = x;
        camera.y = y;
        camera.zoom = 3;
    }
}

drawSolarSystem();
