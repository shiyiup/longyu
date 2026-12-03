import { DESIGNER_PROFILE } from '../data/designerProfile';

export interface TicketPayload {
  visitorName: string;
  topic: string;
  pattern: 'grid' | 'wave' | 'bauhaus';
  stamped: boolean;
  serialNo: string;
  issuedAt: string;
}

/**
 * 在离屏画布中绘制一张美术馆收藏级高清联名纪念票，并触发浏览器下载
 */
export function downloadTicketImage(payload: TicketPayload): void {
  const width = 760;
  const height = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. 留白底色与暖白热敏票体（上下边缘各挖一排已撕开的半圆齿孔）
  ctx.fillStyle = '#E5E0D5';
  ctx.fillRect(0, 0, width, height);

  const paperTop = 18;
  const paperBottom = height - 18;
  ctx.fillStyle = '#F6F3EB';
  ctx.fillRect(10, paperTop, width - 20, paperBottom - paperTop);

  // 顶部与底部边缘半圆撕孔（圆心落于票纸上下边缘线，呈现真实撕断后的半圆缺口）
  for (let x = 36; x <= width - 36; x += 34) {
    ctx.beginPath();
    ctx.arc(x, paperTop, 8.5, 0, Math.PI);
    ctx.fillStyle = '#E5E0D5';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, paperBottom, 8.5, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#E5E0D5';
    ctx.fill();
  }

  // 外框精密细线
  ctx.strokeStyle = '#181816';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 48, width - 72, height - 96);

  // 2. 顶部抬头区
  ctx.fillStyle = '#181816';
  ctx.font = '700 44px "Noto Serif SC", serif';
  ctx.fillText(`${DESIGNER_PROFILE.nameZh} · 秩序工坊`, 68, 114);

  ctx.font = '600 20px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#6B6860';
  ctx.fillText(`LONGYU ORDER ATELIER // NO.${payload.serialNo}`, 68, 152);

  // 分割虚线
  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = '#8F8B80';
  ctx.beginPath();
  ctx.moveTo(68, 182);
  ctx.lineTo(width - 68, 182);
  ctx.stroke();
  ctx.restore();

  // 3. 中央版画艺术图案区域
  const artX = 68;
  const artY = 212;
  const artW = width - 136;
  const artH = 340;

  ctx.fillStyle = '#EAE4D7';
  ctx.fillRect(artX, artY, artW, artH);
  ctx.strokeStyle = '#181816';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(artX, artY, artW, artH);

  drawPatternArtwork(ctx, payload.pattern, artX, artY, artW, artH);

  // 4. 访客联名信息块
  ctx.fillStyle = '#6B6860';
  ctx.font = '500 20px "Noto Sans SC", sans-serif';
  ctx.fillText('致 联 名 访 客 / GUEST', 68, 610);

  ctx.fillStyle = '#181816';
  ctx.font = '900 48px "Noto Sans SC", sans-serif';
  ctx.fillText(payload.visitorName || '有缘同行者', 68, 672);

  ctx.fillStyle = '#6B6860';
  ctx.font = '500 20px "Noto Sans SC", sans-serif';
  ctx.fillText('交 汇 议 题 / TOPIC', 68, 732);

  ctx.fillStyle = '#1A4BFF';
  ctx.font = '700 28px "Noto Sans SC", sans-serif';
  ctx.fillText(payload.topic, 68, 774);

  // 金句摘录
  ctx.fillStyle = '#3B3A36';
  ctx.font = '500 22px "Noto Serif SC", serif';
  ctx.fillText('“平面决定第一眼的心跳，交互决定每一秒的信任。”', 68, 840);

  // 底部虚线
  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = '#8F8B80';
  ctx.beginPath();
  ctx.moveTo(68, 888);
  ctx.lineTo(width - 68, 888);
  ctx.stroke();
  ctx.restore();

  // 5. 商务坐标与时间戳
  ctx.fillStyle = '#181816';
  ctx.font = '600 22px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`邮箱：${DESIGNER_PROFILE.contact.email}`, 68, 938);
  ctx.fillText(`微信：${DESIGNER_PROFILE.contact.wechat}`, 68, 976);

  ctx.fillStyle = '#6B6860';
  ctx.font = '500 18px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`签发时间：${payload.issuedAt} · ${DESIGNER_PROFILE.contact.city}`, 68, 1026);

  // 底部条形码视觉纹理
  let bx = 68;
  for (let i = 0; i < 42; i += 1) {
    const barW = i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 2;
    ctx.fillStyle = '#181816';
    ctx.fillRect(bx, 1044, barW, 24);
    bx += barW + (i % 4 === 0 ? 6 : 3);
  }

  // 6. 如已盖章，绘制朱砂篆刻「龙御印信」
  if (payload.stamped) {
    ctx.save();
    ctx.translate(width - 156, 742);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#E53E24';
    ctx.lineWidth = 5;
    ctx.strokeRect(-58, -58, 116, 116);
    ctx.lineWidth = 2;
    ctx.strokeRect(-48, -48, 96, 96);

    ctx.fillStyle = '#E53E24';
    ctx.font = '900 38px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('龙御', 0, -20);
    ctx.fillText('印信', 0, 24);
    ctx.restore();
  }

  // 触发下载
  const link = document.createElement('a');
  link.download = `龙御秩序工坊-联名纪念票-${payload.serialNo}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/** 在指定画布区域绘制不同风格的版画底纹 */
function drawPatternArtwork(
  ctx: CanvasRenderingContext2D,
  pattern: TicketPayload['pattern'],
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  if (pattern === 'grid') {
    ctx.strokeStyle = 'rgba(24, 24, 22, 0.2)';
    ctx.lineWidth = 1;
    for (let gx = x; gx <= x + w; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
    for (let gy = y; gy <= y + h; gy += 32) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.stroke();
    }
    ctx.fillStyle = '#E53E24';
    ctx.beginPath();
    ctx.arc(x + w * 0.28, y + h * 0.5, 92, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1A4BFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + w * 0.44, y + 48, 220, 220);

    ctx.fillStyle = '#181816';
    ctx.font = '700 76px "Space Grotesk", sans-serif';
    ctx.fillText('ORDER', x + w * 0.47, y + 188);
  } else if (pattern === 'wave') {
    ctx.strokeStyle = '#181816';
    ctx.lineWidth = 2;
    for (let r = 24; r < 420; r += 22) {
      ctx.beginPath();
      ctx.arc(x + w * 0.35, y + h * 0.5, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#E53E24';
    ctx.fillRect(x + w * 0.62, y + 40, 180, 260);
    ctx.fillStyle = '#F6F3EB';
    ctx.font = '900 54px "Noto Serif SC", serif';
    ctx.fillText('序', x + w * 0.71, y + 190);
  } else {
    ctx.fillStyle = '#1A4BFF';
    ctx.beginPath();
    ctx.moveTo(x + 40, y + h - 30);
    ctx.lineTo(x + 240, y + 40);
    ctx.lineTo(x + 400, y + h - 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#E53E24';
    ctx.beginPath();
    ctx.arc(x + w - 150, y + 130, 88, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#181816';
    ctx.fillRect(x + 80, y + 150, 440, 38);
    ctx.fillStyle = '#F6F3EB';
    ctx.font = '700 22px "IBM Plex Mono", "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('LONGYU // 10+ YEARS VISUAL & INTERACTION', x + 98, y + 176);
  }

  ctx.restore();
}
