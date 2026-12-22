// 《进化卡包》好友分享送卡包模块（纯 ESM 无 DOM 依赖，便于 Node 全量自测）
// 纯静态模式：每日首次分享立送卡包券 + ?ref= 邀请新手礼包 + EVO2-ACK- 防篡改好友回执核销
// 后续接入 Cloudflare Workers + D1/KV 时，仅需替换 ReferralAdapter 实现服务端 ?ref= 自动记账

import { fnv1a32 } from './daily.js';

export const MAX_VERIFIED_REFERRALS = 10;

export const REFERRAL_MILESTONES = [
  { count: 1,  packId: 'eukaryote', qty: 1, mutagens: {},           label: '真核卡包券 ×1' },
  { count: 3,  packId: 'multicell', qty: 1, mutagens: { shiny: 2 }, label: '多细胞卡包券 ×1 + 高能诱变剂 ×2' },
  { count: 5,  packId: 'cambrian',  qty: 1, mutagens: { shiny: 2 }, label: '寒武纪卡包券 ×1 + 高能诱变剂 ×2' },
  { count: 10, packId: 'cambrian',  qty: 2, mutagens: { shiny: 3 }, label: '寒武纪卡包券 ×2 + 高能诱变剂 ×3' },
];

// 去除易混淆字符 0/O/1/I，确保口令易读易抄写
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const INVITE_CODE_RE = /^EVO-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;

export function generateInviteCode(seedStr = '') {
  let h = fnv1a32(`EVO-REF|${seedStr}|${Date.now()}|${Math.random()}`);
  let body = '';
  for (let i = 0; i < 6; i++) {
    body += CODE_ALPHABET[h % CODE_ALPHABET.length];
    h = fnv1a32(`${h}|${i}|${seedStr}`);
  }
  return `EVO-${body}`;
}

export function normalizeInviteCode(raw) {
  const clean = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!INVITE_CODE_RE.test(clean)) return '';
  return clean;
}

export function buildShareLink(baseUrl, inviteCode, textMode = false) {
  const code = normalizeInviteCode(inviteCode);
  if (!code) throw new Error('无效的邀请码');
  const url = new URL(baseUrl);
  url.search = '';
  url.hash = '';
  if (textMode) url.searchParams.set('mode', 'text');
  url.searchParams.set('ref', code);
  return url.toString();
}

export function buildShareCopyText(shareLink, inviteCode, discoveredCount = 0) {
  const progress = discoveredCount > 0 ? `我已收集 ${discoveredCount}/122 种演化物种` : '我刚开始玩这款超上头的卡牌演化游戏';
  return [
    `🧪《进化卡包 Evolve Cards》— 从原始汤化学分子一路合成到宇宙奇点！`,
    `${progress}，来一起撕卡包、打大灭绝 Boss 爬塔！`,
    `🎁 用我的专属链接打开即领：原始汤卡包券 ×2 + 高能诱变剂 ×1 + 150 RNA`,
    `邀请码：${inviteCode}`,
    `直达链接：${shareLink}`,
  ].join('\n');
}

// ---- UTF-8 安全 Base64（兼容浏览器与 Node） ----
function encodeBase64Utf8(str) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'utf8').toString('base64');
  }
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function decodeBase64Utf8(b64) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf8');
  }
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function exportReferralAck({ inviterCode, friendCode, friendName = '演化新朋友', dateKey }) {
  const inv = normalizeInviteCode(inviterCode);
  const fri = normalizeInviteCode(friendCode);
  if (!inv || !fri) throw new Error('邀请码或好友码格式非法');
  if (inv === fri) throw new Error('无法为自己的邀请码生成回执');
  const payload = {
    v: 1,
    i: inv,
    f: fri,
    n: String(friendName || '演化新朋友').slice(0, 20),
    d: String(dateKey || ''),
  };
  const json = JSON.stringify(payload);
  const chk = fnv1a32(`EVO2-ACK-SALT|${json}`).toString(16).padStart(8, '0');
  return `EVO2-ACK-${chk}-${encodeBase64Utf8(json)}`;
}

export function verifyReferralAck(rawCode, expectedInviterCode) {
  const expected = normalizeInviteCode(expectedInviterCode);
  if (!expected) throw new Error('本地邀请码无效');
  const raw = String(rawCode || '').trim();
  if (!raw.startsWith('EVO2-ACK-')) throw new Error('回执码格式错误，需以 EVO2-ACK- 开头');
  const parts = raw.split('-');
  if (parts.length < 4) throw new Error('回执码结构不完整');
  const chk = parts[2];
  const b64 = parts.slice(3).join('-');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(b64) || b64.length % 4 !== 0) {
    throw new Error('回执码格式非法（可能包含多余字符）');
  }
  let json;
  try {
    json = decodeBase64Utf8(b64);
  } catch {
    throw new Error('回执码解码失败，请确认粘贴完整');
  }
  const expectedChk = fnv1a32(`EVO2-ACK-SALT|${json}`).toString(16).padStart(8, '0');
  if (chk !== expectedChk) throw new Error('回执码校验失败（内容可能已被篡改）');

  let p;
  try {
    p = JSON.parse(json);
  } catch {
    throw new Error('回执码内容解析失败');
  }
  if (!p || p.v !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(String(p.d || ''))) {
    throw new Error('回执码版本或日期字段非法');
  }
  const inv = normalizeInviteCode(p.i);
  const fri = normalizeInviteCode(p.f);
  if (!inv || !fri) throw new Error('回执码内邀请码格式非法');
  if (inv !== expected) throw new Error(`该回执码属于邀请码 ${inv}，与你的 ${expected} 不匹配`);
  if (fri === expected) throw new Error('不能核销自己生成的邀请回执');

  return {
    inviterCode: inv,
    friendCode: fri,
    friendName: String(p.n || '演化新朋友').slice(0, 20),
    dateKey: String(p.d),
  };
}
