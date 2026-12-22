// 《进化卡包》独立多账号管理与跨设备同步口令模块
// 静态部署模式：本地加盐 SHA-256 哈希 + 账号隔离存档 + EVO2- 同步口令迁移
// 未来挂载到正式域名且存在 window.GF?.auth 时自动切换云端同步适配器标识

export const ACCOUNTS_KEY = 'evolve_cards_accounts_v1';
export const SESSION_KEY = 'evolve_cards_session_v1';
export const GUEST_SAVE_KEY = 'evolve_cards_save_v2';
export const AVATAR_CHOICES = ['🧪', '🦠', '🔬', '🪸', '🦐', '🦖', '🔥', '🏙️', '🛸', '✦'];

const USERNAME_RE = /^[a-zA-Z0-9_\u4e00-\u9fa5]{3,16}$/;

function randomHex(bytes = 12) {
  const arr = new Uint8Array(bytes);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

function fallbackDigestHex(text) {
  // 纯 JS 确定性混合哈希（仅在无 crypto.subtle 的受限环境兜底，避免明文存密）
  let h1 = 0xdeadbeef ^ text.length;
  let h2 = 0x41c6ce57 ^ text.length;
  let h3 = 0x1b873593 ^ text.length;
  let h4 = 0x85ebca6b ^ text.length;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
    h3 = Math.imul(h3 ^ ch, 2246822507);
    h4 = Math.imul(h4 ^ ch, 3266489909);
  }
  const mix = h => ((h ^ (h >>> 16)) >>> 0).toString(16).padStart(8, '0');
  return mix(h1) + mix(h2) + mix(h3) + mix(h4) + mix(h1 ^ h3) + mix(h2 ^ h4) + mix(h1 ^ h4) + mix(h2 ^ h3);
}

async function hashPassword(salt, password) {
  const input = `${salt}:${password}`;
  if (globalThis.crypto?.subtle && typeof TextEncoder !== 'undefined') {
    const data = new TextEncoder().encode(input);
    const buf = await globalThis.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
  }
  return fallbackDigestHex(input);
}

function fnvChecksum(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).toUpperCase().padStart(7, '0');
}

function utf8ToBase64(str) {
  if (typeof TextEncoder !== 'undefined' && typeof btoa === 'function') {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  return Buffer.from(str, 'utf8').toString('base64');
}

function base64ToUtf8(b64) {
  if (typeof TextDecoder !== 'undefined' && typeof atob === 'function') {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(b64, 'base64').toString('utf8');
}

function sanitizeAccount(acc) {
  if (!acc) return null;
  const { salt, passHash, ...safe } = acc;
  return safe;
}

export class AccountManager {
  constructor() {
    this._accounts = this._readJson(ACCOUNTS_KEY, {});
    this._session = this._readJson(SESSION_KEY, null);
  }

  _readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  _writeJson(key, val) {
    try {
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  getSyncMode() {
    if (typeof window !== 'undefined' && window.GF?.auth) {
      return { mode: 'cloud', label: '云端账号同步已启用' };
    }
    return { mode: 'local', label: '本地加密存档 · 支持同步码跨端迁移' };
  }

  listAccounts() {
    return Object.values(this._accounts)
      .map(sanitizeAccount)
      .sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0));
  }

  getCurrentUser() {
    const key = this._session?.usernameLower;
    if (!key || !this._accounts[key]) return null;
    return sanitizeAccount(this._accounts[key]);
  }

  getSaveKeyForUser(user) {
    return user?.uid ? `${GUEST_SAVE_KEY}_acc_${user.uid}` : GUEST_SAVE_KEY;
  }

  getActiveSaveKey() {
    return this.getSaveKeyForUser(this.getCurrentUser());
  }

  async register({ username, nickname = '', password, avatar = '🧪', bindGuestSave = true }) {
    const cleanUser = String(username || '').trim();
    if (!USERNAME_RE.test(cleanUser)) {
      throw new Error('用户名需为 3–16 位字母、数字、下划线或中文');
    }
    const cleanPass = String(password || '');
    if (cleanPass.length < 6) {
      throw new Error('密码长度至少需要 6 位');
    }
    const lower = cleanUser.toLowerCase();
    if (this._accounts[lower]) {
      throw new Error('该用户名已被注册，请直接登录或更换用户名');
    }

    const salt = randomHex(12);
    const passHash = await hashPassword(salt, cleanPass);
    const now = Date.now();
    const uid = `${now.toString(36)}_${randomHex(4)}`;
    const record = {
      uid,
      username: cleanUser,
      nickname: String(nickname || '').trim() || cleanUser,
      avatar: AVATAR_CHOICES.includes(avatar) ? avatar : AVATAR_CHOICES[0],
      salt,
      passHash,
      createdAt: now,
      lastLoginAt: now,
    };

    this._accounts[lower] = record;
    this._writeJson(ACCOUNTS_KEY, this._accounts);

    // 若选择继承游客进度且存在游客存档，则复制给新账号
    if (bindGuestSave) {
      try {
        const guestRaw = localStorage.getItem(GUEST_SAVE_KEY);
        if (guestRaw) {
          localStorage.setItem(this.getSaveKeyForUser(record), guestRaw);
        }
      } catch {
        // ignore copy errors
      }
    }

    this._session = { usernameLower: lower };
    this._writeJson(SESSION_KEY, this._session);
    return sanitizeAccount(record);
  }

  async login({ username, password }) {
    const cleanUser = String(username || '').trim();
    const lower = cleanUser.toLowerCase();
    const record = this._accounts[lower];
    if (!record) {
      throw new Error('账号不存在，请先注册');
    }
    const checkHash = await hashPassword(record.salt, String(password || ''));
    if (checkHash !== record.passHash) {
      throw new Error('密码不正确');
    }
    record.lastLoginAt = Date.now();
    this._writeJson(ACCOUNTS_KEY, this._accounts);
    this._session = { usernameLower: lower };
    this._writeJson(SESSION_KEY, this._session);
    return sanitizeAccount(record);
  }

  logout() {
    this._session = null;
    this._writeJson(SESSION_KEY, null);
  }

  updateProfile({ nickname, avatar }) {
    const lower = this._session?.usernameLower;
    if (!lower || !this._accounts[lower]) throw new Error('当前为游客模式，请先登录账号');
    const rec = this._accounts[lower];
    if (nickname !== undefined) {
      const cleanNick = String(nickname).trim();
      if (!cleanNick || cleanNick.length > 20) throw new Error('昵称需为 1–20 个字符');
      rec.nickname = cleanNick;
    }
    if (avatar !== undefined && AVATAR_CHOICES.includes(avatar)) {
      rec.avatar = avatar;
    }
    this._writeJson(ACCOUNTS_KEY, this._accounts);
    return sanitizeAccount(rec);
  }

  exportSyncPassport(engineState) {
    const user = this.getCurrentUser();
    const payload = {
      v: 1,
      exportedAt: Date.now(),
      account: user ? { uid: user.uid, username: user.username, nickname: user.nickname, avatar: user.avatar } : null,
      save: engineState,
    };
    const json = JSON.stringify(payload);
    const b64 = utf8ToBase64(json);
    const sum = fnvChecksum(b64);
    return `EVO2-${sum}-${b64}`;
  }

  importSyncPassport(code) {
    const trimmed = String(code || '').trim().replace(/\s+/g, '');
    if (!trimmed.startsWith('EVO2-')) {
      throw new Error('同步口令格式不正确（需以 EVO2- 开头）');
    }
    const rest = trimmed.slice(5);
    const sep = rest.indexOf('-');
    if (sep <= 0) throw new Error('同步口令校验位缺失');
    const sum = rest.slice(0, sep).toUpperCase();
    const b64 = rest.slice(sep + 1);
    if (fnvChecksum(b64) !== sum) {
      throw new Error('同步口令校验失败，可能复制不完整或已被修改');
    }
    let payload;
    try {
      payload = JSON.parse(base64ToUtf8(b64));
    } catch {
      throw new Error('同步口令解析失败');
    }
    if (!payload?.save || typeof payload.save !== 'object' || !payload.save.res || !payload.save.cards) {
      throw new Error('同步口令内缺少有效存档数据');
    }
    // 严格数值与结构白名单校验，防止 Infinity / 负数 / 非法副本数注入污染
    const cleanRes = {};
    for (const [k, v] of Object.entries(payload.save.res)) {
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) {
        throw new Error(`同步口令内资源数值异常（${k}）`);
      }
      cleanRes[k] = Math.min(v, 1e15);
    }
    const cleanCards = {};
    for (const [id, entry] of Object.entries(payload.save.cards)) {
      if (!entry || typeof entry !== 'object') continue;
      const safeInt = n => (Number.isInteger(n) && n >= 0 && n <= 1e7) ? n : 0;
      cleanCards[id] = {
        normal: safeInt(entry.normal),
        shiny: safeInt(entry.shiny),
        mutant: safeInt(entry.mutant),
        primal: safeInt(entry.primal),
        discovered: Boolean(entry.discovered),
      };
    }
    return {
      account: payload.account || null,
      save: { ...payload.save, res: cleanRes, cards: cleanCards },
      exportedAt: payload.exportedAt || null,
    };
  }
}
