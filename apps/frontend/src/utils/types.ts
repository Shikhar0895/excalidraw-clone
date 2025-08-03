export type Session = {
  expiresAt: Date;
  token: string;
  createdAt: Date;
  updatedAt: Date;
  ipAddress: string;
  userAgent: string;
  userId: string;
  id: string;
};

/**
 * Represents the user's profile information.
 */
export type User = {
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null | undefined;
  createdAt: Date;
  updatedAt: Date;
  id: string;
};

/**
 * Represents the entire authentication data object.
 */
export type AuthData = {
  user: User;
  session: Session;
};