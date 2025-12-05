import prisma from '../config/database';
import { Prisma } from '@prisma/client';
import { hashToken, getRefreshTokenExpiry } from '../plugins/jwt';
import { Logger } from '../utils/logger';

export class RefreshTokenService {
  /**
   * Store a new refresh token (hashed) in the database
   */
  async storeRefreshToken(
    userId: string,
    token: string,
    deviceInfo?: string
  ): Promise<void> {
    const tokenHash = hashToken(token);
    const expiresAt = getRefreshTokenExpiry();

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        deviceInfo,
        expiresAt,
        revoked: false
      }
    });

    Logger.debug(`Stored refresh token for user ${userId}`);
  }

  /**
   * Validate a refresh token and return the associated user ID
   */
  async validateRefreshToken(token: string): Promise<string | null> {
    const tokenHash = hashToken(token);

    const storedToken = await prisma.refreshToken.findFirst({
      where: {
        tokenHash,
        revoked: false,
        expiresAt: { gt: new Date() }
      }
    });

    if (!storedToken) {
      return null;
    }

    return storedToken.userId;
  }

  /**
   * Rotate refresh token: revoke old one and create new one
   */
  async rotateRefreshToken(
    oldToken: string,
    newToken: string,
    userId: string,
    deviceInfo?: string
  ): Promise<boolean> {
    const oldTokenHash = hashToken(oldToken);
    const newTokenHash = hashToken(newToken);
    const expiresAt = getRefreshTokenExpiry();

    try {
      // Use transaction to ensure atomicity
      await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        // Revoke old token
        await tx.refreshToken.updateMany({
          where: { tokenHash: oldTokenHash },
          data: { revoked: true }
        });

        // Create new token
        await tx.refreshToken.create({
          data: {
            userId,
            tokenHash: newTokenHash,
            deviceInfo,
            expiresAt,
            revoked: false
          }
        });
      });

      Logger.debug(`Rotated refresh token for user ${userId}`);
      return true;
    } catch (error) {
      Logger.error('Failed to rotate refresh token', error);
      return false;
    }
  }

  /**
   * Revoke all refresh tokens for a user (logout from all devices)
   */
  async revokeAllUserTokens(userId: string): Promise<number> {
    const result = await prisma.refreshToken.updateMany({
      where: { userId, revoked: false },
      data: { revoked: true }
    });

    Logger.info(`Revoked ${result.count} refresh tokens for user ${userId}`);
    return result.count;
  }

  /**
   * Revoke a specific refresh token
   */
  async revokeToken(token: string): Promise<boolean> {
    const tokenHash = hashToken(token);

    const result = await prisma.refreshToken.updateMany({
      where: { tokenHash },
      data: { revoked: true }
    });

    return result.count > 0;
  }

  /**
   * Clean up expired tokens (for scheduled cleanup)
   */
  async cleanupExpiredTokens(batchSize: number = 500): Promise<number> {
    const result = await prisma.refreshToken.deleteMany({
      where: {
        OR: [
          { expiresAt: { lt: new Date() } },
          { revoked: true, createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } }
        ]
      }
    });

    if (result.count > 0) {
      Logger.info(`Cleaned up ${result.count} expired/revoked refresh tokens`);
    }

    return result.count;
  }

  /**
   * Get active sessions for a user
   */
  async getUserSessions(userId: string): Promise<Array<{
    id: string;
    deviceInfo: string | null;
    createdAt: Date;
    expiresAt: Date;
  }>> {
    const tokens = await prisma.refreshToken.findMany({
      where: {
        userId,
        revoked: false,
        expiresAt: { gt: new Date() }
      },
      select: {
        id: true,
        deviceInfo: true,
        createdAt: true,
        expiresAt: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return tokens;
  }
}
