export enum SessionStatus {
  Pending = 'Pending',
  Success = 'Success',
  Used = 'Used',
  Expired = 'Expired'
}

export interface CreateSessionRequest {
  kioskConnectionId: string;
}

export interface CreateSessionResponse {
  sessionId: string;
  qrCodeUrl?: string;
}

export interface AuthorizeSessionRequest {
  sessionId: string;
}

export interface AuthorizeSessionResponse {
  success: boolean;
  message?: string;
}

export interface SessionInfo {
  sessionId: string;
  status: SessionStatus;
  expiresAt: string;
  userId?: string;
  user?: {
    id: string;
    userName: string;
    email: string;
    faceUploadId: string;
  };
}

export interface ConsumeSessionResponse {
  success: boolean;
  user?: {
    id: string;
    userName: string;
    email: string;
    faceUploadId: string;
  };
  sessionId: string;
}

export interface KioskNotification {
  sessionId: string;
  user: {
    id: string;
    userName: string;
    email: string;
    faceUploadId: string;
  };
}
