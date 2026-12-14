import { createPrivateKey } from "node:crypto";
import { google } from "googleapis";

export interface DriveFileResult {
  id: string;
  name: string;
  mimeType: string;
  webViewLink: string;
  thumbnailLink?: string;
}

export class DriveProjectUnavailableError extends Error {
  constructor(cause: unknown) {
    super(
      "Google Drive is unavailable because the configured Google Cloud project was deleted. Replace the service-account credentials with credentials from an active project that has the Drive API enabled.",
      { cause },
    );
    this.name = "DriveProjectUnavailableError";
  }
}

function normalizePrivateKey(value: string): string {
  const key = value
    .trim()
    .replace(/^["']|["'],?$/g, "")
    .replace(/\\n/g, "\n");

  if (key.startsWith("-----BEGIN")) {
    return key;
  }

  const encodedKey = key.replace(/\s/g, "");
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encodedKey)) {
    throw new Error("Google Drive private key must be PEM or base64-encoded PKCS#8.");
  }

  try {
    createPrivateKey({
      key: Buffer.from(encodedKey, "base64"),
      format: "der",
      type: "pkcs8",
    });
  } catch (error) {
    throw new Error(
      "Google Drive private key must be PEM or base64-encoded PKCS#8.",
      { cause: error },
    );
  }

  const lines = encodedKey.match(/.{1,64}/g) ?? [];
  return `-----BEGIN PRIVATE KEY-----\n${lines.join("\n")}\n-----END PRIVATE KEY-----`;
}

function isDeletedProjectError(error: unknown): boolean {
  if (!error || typeof error !== "object" || !("response" in error)) {
    return false;
  }

  const response = error.response;
  if (!response || typeof response !== "object" || !("data" in response)) {
    return false;
  }

  const data = response.data; 
  if (!data || typeof data !== "object" || !("error" in data)) {
    return false;
  }

  const apiError = data.error;
  return (
    !!apiError &&
    typeof apiError === "object" &&
    "message" in apiError &&
    typeof apiError.message === "string" &&
    /project .* has been deleted/i.test(apiError.message)
  );
}

/**
 * Searches shared Google Drive folders for files matching a keyword
 */
export async function searchDriveFiles(query: string): Promise<DriveFileResult[]> {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!clientEmail || !privateKey) {
    throw new Error("Google Drive service account credentials are not configured.");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: normalizePrivateKey(privateKey),
    },
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
  const drive = google.drive({ version: "v3", auth });
  const safeQuery = query.trim().replace(/\\/g, "\\\\").replace(/'/g, "\\'");

  if (!safeQuery) {
    throw new Error("A non-empty Google Drive search query is required.");
  }

  try {
    const response = await drive.files.list({
      q: `trashed = false and (name contains '${safeQuery}' or fullText contains '${safeQuery}')`,
      corpora: "allDrives",
      includeItemsFromAllDrives: true,
      supportsAllDrives: true,
      pageSize: 5,
      fields: "files(id, name, mimeType, webViewLink, thumbnailLink)",
      orderBy: "modifiedTime desc",
    });

    const files = response.data.files || [];

    return files.map((file) => ({
      id: file.id || "",
      name: file.name || "Untitled Document",
      mimeType: file.mimeType || "application/octet-stream",
      webViewLink: file.webViewLink || "#",
      thumbnailLink: file.thumbnailLink || undefined,
    }));
  } catch (error) {
    if (isDeletedProjectError(error)) {
      throw new DriveProjectUnavailableError(error);
    }
    throw error;
  }
}