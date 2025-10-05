import * as crypto from 'crypto';

const SALT_ROUNDS = 12;
const ENCRYPTION_KEY = process.env.TCKN_ENCRYPTION_KEY || 'default-key-32-chars-long-123456';
const ALGORITHM = 'aes-256-gcm';

/**
 * TCKN doğrulama algoritması (d10/d11 kontrol)
 */
export function validateTCKN(tckn: string): boolean {
  if (!tckn || tckn.length !== 11 || !/^\d+$/.test(tckn)) {
    return false;
  }

  // İlk hane 0 olamaz
  if (tckn[0] === '0') {
    return false;
  }

  const digits = tckn.split('').map(Number);
  
  // d10 kontrolü
  const d10 = (digits[0] + digits[2] + digits[4] + digits[6] + digits[8]) * 7 - 
              (digits[1] + digits[3] + digits[5] + digits[7]);
  const d10Check = d10 % 10;
  
  if (d10Check !== digits[9]) {
    return false;
  }

  // d11 kontrolü
  const d11 = (digits[0] + digits[1] + digits[2] + digits[3] + digits[4] + 
               digits[5] + digits[6] + digits[7] + digits[8] + digits[9]) % 10;
  
  return d11 === digits[10];
}

/**
 * TCKN hash oluşturma (SHA-256 + salt)
 */
export function hashTCKN(tckn: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.createHash('sha256')
    .update(tckn + salt)
    .digest('hex');
  
  return `${hash}:${salt}`;
}

/**
 * TCKN hash doğrulama
 */
export function verifyTCKNHash(tckn: string, hashedTCKN: string): boolean {
  const [hash, salt] = hashedTCKN.split(':');
  const computedHash = crypto.createHash('sha256')
    .update(tckn + salt)
    .digest('hex');
  
  return computedHash === hash;
}

/**
 * TCKN şifreleme (AES-256-GCM)
 */
export function encryptTCKN(tckn: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, Buffer.from(ENCRYPTION_KEY, 'utf8'), iv);
  
  let encrypted = cipher.update(tckn, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
}

/**
 * TCKN şifre çözme (AES-256-GCM)
 */
export function decryptTCKN(encryptedTCKN: string): string {
  const [ivHex, authTagHex, encrypted] = encryptedTCKN.split(':');
  
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  
  const decipher = crypto.createDecipheriv(ALGORITHM, Buffer.from(ENCRYPTION_KEY, 'utf8'), iv);
  decipher.setAuthTag(authTag);
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
}

/**
 * Güvenli TCKN işleme (doğrulama + hash + şifreleme)
 */
export function processTCKN(tckn: string): { hash: string; encrypted: string } {
  if (!validateTCKN(tckn)) {
    throw new Error('Geçersiz TC Kimlik Numarası');
  }
  
  return {
    hash: hashTCKN(tckn),
    encrypted: encryptTCKN(tckn)
  };
}