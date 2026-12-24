export function drawBonsaiTerrace(ctx, width, height) {
    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, '#1e2436');
    skyGrad.addColorStop(0.65, '#3b4252');
    skyGrad.addColorStop(1, '#4c566a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Distant mountains
    ctx.fillStyle = '#2e3440';
    ctx.beginPath();
    ctx.moveTo(0, height - 140);
    ctx.lineTo(140, height - 240);
    ctx.lineTo(290, height - 170);
    ctx.lineTo(460, height - 270);
    ctx.lineTo(650, height - 180);
    ctx.lineTo(width, height - 230);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Terrace stone floor
    const floorY = height - 70;
    ctx.fillStyle = '#434c5e';
    ctx.fillRect(0, floorY, width, 70);

    // Terrace top trim
    ctx.fillStyle = '#5e6a82';
    ctx.fillRect(0, floorY, width, 8);

    // Wooden railing posts & rail
    ctx.fillStyle = '#6b4c35';
    ctx.fillRect(0, floorY - 36, width, 6);
    for (let x = 40; x < width; x += 120) {
        ctx.fillRect(x, floorY - 36, 8, 36);
    }

    // Bonsai tree on the left side of the terrace
    drawBonsaiTree(ctx, 110, floorY);
}

function drawBonsaiTree(ctx, baseX, floorY) {
    // Ceramic pot
    ctx.fillStyle = '#8b4513';
    ctx.beginPath();
    ctx.moveTo(baseX - 38, floorY - 24);
    ctx.lineTo(baseX + 38, floorY - 24);
    ctx.lineTo(baseX + 28, floorY);
    ctx.lineTo(baseX - 28, floorY);
    ctx.closePath();
    ctx.fill();

    // Pot rim
    ctx.fillStyle = '#a0522d';
    ctx.fillRect(baseX - 42, floorY - 28, 84, 6);

    // Curved trunk
    ctx.strokeStyle = '#4a3525';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(baseX, floorY - 26);
    ctx.quadraticCurveTo(baseX - 18, floorY - 60, baseX + 8, floorY - 90);
    ctx.quadraticCurveTo(baseX + 22, floorY - 110, baseX + 6, floorY - 125);
    ctx.stroke();

    // Branch
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(baseX - 4, floorY - 75);
    ctx.quadraticCurveTo(baseX - 28, floorY - 82, baseX - 36, floorY - 95);
    ctx.stroke();

    // Foliage pads
    const pads = [
        { x: baseX - 38, y: floorY - 102, rx: 28, ry: 14, color: '#4d7c4f' },
        { x: baseX + 8, y: floorY - 134, rx: 36, ry: 17, color: '#5b8e5e' },
        { x: baseX + 28, y: floorY - 112, rx: 24, ry: 12, color: '#436e45' },
    ];

    for (const pad of pads) {
        ctx.fillStyle = pad.color;
        ctx.beginPath();
        ctx.ellipse(pad.x, pad.y, pad.rx, pad.ry, 0, 0, Math.PI * 2);
        ctx.fill();
    }
}
