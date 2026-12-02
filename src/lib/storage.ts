import fs from "fs";
import path from "path";
import os from "os";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  userAgent?: string;
  receivedAt: string;
}

interface DataPaths {
  messagesFile: string;
  auditFile: string;
}

let cachedPaths: DataPaths | null = null;

function resolveDataDir(): string {
  const localDir = path.join(process.cwd(), "data");
  try {
    fs.mkdirSync(localDir, { recursive: true, mode: 0o700 });
    const testFile = path.join(localDir, ".test-write");
    fs.writeFileSync(testFile, "ok");
    fs.unlinkSync(testFile);
    return localDir;
  } catch {
    // Fallback for read-only / transient serverless & Workers environments
    const tmpDir = path.join(os.tmpdir(), "portfolio-data");
    try {
      fs.mkdirSync(tmpDir, { recursive: true, mode: 0o700 });
      return tmpDir;
    } catch {
      return os.tmpdir();
    }
  }
}

function getDataPaths(): DataPaths {
  if (!cachedPaths) {
    const dir = resolveDataDir();
    cachedPaths = {
      messagesFile: path.join(dir, "messages.json"),
      auditFile: path.join(dir, "audit.log"),
    };
  }
  return cachedPaths;
}

// In-memory buffer fallback for transient environments
const memoryMessages: ContactMessage[] = [];
const memoryAudit: string[] = [];

/**
 * Anonymizes client IP addresses for security audit logging without persisting PII.
 */
export function maskIp(ip: string): string {
  if (!ip || ip === "127.0.0.1" || ip === "::1") return "localhost";
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.xxx`;
    }
  } else if (ip.includes(":")) {
    const parts = ip.split(":");
    return `${parts.slice(0, 3).join(":")}:xxxx:...`;
  }
  return "masked-ip";
}

/**
 * Saves contact message. In compliance with user privacy principles,
 * visitor IP addresses are NOT stored in persistent message records.
 */
export function saveMessage(msg: Omit<ContactMessage, "id" | "receivedAt">): ContactMessage {
  const id = `msg_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const messageObj: ContactMessage = {
    ...msg,
    id,
    receivedAt: new Date().toISOString(),
  };

  memoryMessages.unshift(messageObj);
  if (memoryMessages.length > 500) memoryMessages.pop();

  try {
    const { messagesFile } = getDataPaths();
    let messages: ContactMessage[] = [];
    if (fs.existsSync(messagesFile)) {
      try {
        messages = JSON.parse(fs.readFileSync(messagesFile, "utf-8"));
      } catch {
        messages = [];
      }
    }

    messages.unshift(messageObj);
    if (messages.length > 500) messages = messages.slice(0, 500);

    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2), {
      mode: 0o600,
      encoding: "utf-8",
    });
  } catch (err) {
    console.warn("Notice: Message saved to in-memory buffer (read-only filesystem):", err);
  }

  // Mask email for internal audit log to minimize stored personal data
  const maskedEmail = msg.email.replace(/^(.)(.*)(@.*)$/, (_, first, _rest, domain) => `${first}***${domain}`);
  logSecurityEvent("MESSAGE_RECEIVED", `Message ID ${id} from ${maskedEmail}`);
  return messageObj;
}

export function getMessages(): ContactMessage[] {
  try {
    const { messagesFile } = getDataPaths();
    const data = JSON.parse(fs.readFileSync(messagesFile, "utf-8"));
    return Array.isArray(data) && data.length > 0 ? data : memoryMessages;
  } catch {
    return memoryMessages;
  }
}

export function logSecurityEvent(type: string, details: string) {
  const line = `[${new Date().toISOString()}] [${type}] ${details}\n`;
  memoryAudit.unshift(line.trim());
  if (memoryAudit.length > 100) memoryAudit.pop();

  try {
    const { auditFile } = getDataPaths();
    fs.appendFileSync(auditFile, line, { mode: 0o600, encoding: "utf-8" });
  } catch {
    // Fail gracefully in read-only environments
  }
}

export function getRecentAuditLogs(limit: number = 50): string[] {
  try {
    const { auditFile } = getDataPaths();
    const content = fs.readFileSync(auditFile, "utf-8");
    const lines = content.trim().split("\n").filter(Boolean);
    const combined = [...lines.slice(-limit).reverse(), ...memoryAudit];
    return Array.from(new Set(combined)).slice(0, limit);
  } catch {
    return memoryAudit.slice(0, limit);
  }
}
