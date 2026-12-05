const sharp = require("sharp");
const src = process.argv[2], out = process.argv[3];
(async () => {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;
  // warna latar = rata-rata sudut
  const corners = [[0,0],[w-1,0],[0,h-1],[w-1,h-1]].map(([x,y]) => px(x,y));
  const bg = [0,1,2].map(c => corners.reduce((s,i)=>s+data[i+c],0)/4);
  console.log("size", w, h, "bg", bg.map(Math.round));
  const dist = (i) => Math.hypot(data[i]-bg[0], data[i+1]-bg[1], data[i+2]-bg[2]);
  const TOL = 60;
  const seen = new Uint8Array(w*h);
  const stack = [];
  for (let x=0;x<w;x++){stack.push([x,0],[x,h-1]);}
  for (let y=0;y<h;y++){stack.push([0,y],[w-1,y]);}
  while (stack.length) {
    const [x,y] = stack.pop();
    if (x<0||y<0||x>=w||y>=h||seen[y*w+x]) continue;
    if (dist(px(x,y)) > TOL) continue;
    seen[y*w+x]=1;
    stack.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
  }
  // transparan untuk latar; tepi halus: piksel berbatasan dengan latar dicampur ke putih/alpha parsial
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
    const i = px(x,y);
    if (seen[y*w+x]) { data[i+3]=0; continue; }
    let nb = 0;
    for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx=x+dx, ny=y+dy;
      if (nx>=0&&ny>=0&&nx<w&&ny<h&&seen[ny*w+nx]) nb++;
    }
    if (nb) data[i+3] = Math.round(255*(1-0.35*nb));
  }
  const buf = await sharp(data,{raw:{width:w,height:h,channels:4}}).trim().png().toBuffer();
  const m = await sharp(buf).metadata();
  // perbesar 4x agar tajam saat ditampilkan
  await sharp(buf).resize(Math.min(m.width, 512), Math.min(m.height, 512), {fit:'inside', kernel:"lanczos3"}).png().toFile(out);
  console.log("trimmed", m.width, m.height);
})();

