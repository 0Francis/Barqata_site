import * as bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/UserRepository';
import { UserRole } from '../types/prisma';
import { LoginRequest, RegisterRequest, AuthResponse, AuthResponseWithRefresh } from '../types';
import { 
  generateTokenPair, 
  generateAccessToken, 
  generateRefreshToken,
  verifyAccessToken, 
  verifyRefreshToken 
} from '../plugins/jwt';
import { RefreshTokenService } from './RefreshTokenService';
import { Logger } from '../utils/logger';

export class AuthService {
  private userRepository: UserRepository;
  private refreshTokenService: RefreshTokenService;

  constructor() {
    this.userRepository = new UserRepository();
    this.refreshTokenService = new RefreshTokenService();
  }

  async login(credentials: LoginRequest, deviceInfo?: string): Promise<AuthResponseWithRefresh> {
    const { email, password } = credentials;

    // Find user by email
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Generate token pair
    const payload = { id: user.id, email: user.email, role: user.role };
    const { accessToken, refreshToken, expiresIn } = generateTokenPair(payload);

    // Store refresh token in database
    await this.refreshTokenService.storeRefreshToken(user.id, refreshToken, deviceInfo);

    Logger.info(`User logged in: ${email}`);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role as UserRole,
        name: user.profile?.name || user.email.split('@')[0],
        farmName: user.profile?.farmName || 'Unknown Farm'
      },
      token: accessToken,
      refreshToken,
      expiresIn
    };
  }

  async register(data: RegisterRequest, deviceInfo?: string): Promise<AuthResponseWithRefresh> {
    const { email, password, name, farmName, farmSize, phone, location } = data;

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user with profile
    const user = await this.userRepository.createWithProfile({
      email,
      password: hashedPassword,
      role: UserRole.FARMER,
      name,
      farmName,
      farmSize,
      phone,
      location
    });

    // Generate token pair
    const payload = { id: user.id, email: user.email, role: user.role };
    const { accessToken, refreshToken, expiresIn } = generateTokenPair(payload);

    // Store refresh token in database
    await this.refreshTokenService.storeRefreshToken(user.id, refreshToken, deviceInfo);

    Logger.info(`New user registered: ${email}`);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role as UserRole,
        name: user.profile!.name,
        farmName: user.profile!.farmName
      },
      token: accessToken,
      refreshToken,
      expiresIn
    };
  }

  async refreshAccessToken(oldRefreshToken: string, deviceInfo?: string): Promise<{
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }> {
    // Verify the refresh token JWT
    const decoded = verifyRefreshToken(oldRefreshToken);

    // Validate against database
    const userId = await this.refreshTokenService.validateRefreshToken(oldRefreshToken);
    if (!userId || userId !== decoded.id) {
      throw new Error('Invalid refresh token');
    }

    // Get user to ensure they still exist
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Generate new token pair
    const payload = { id: user.id, email: user.email, role: user.role };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    // Rotate refresh token in database
    await this.refreshTokenService.rotateRefreshToken(
      oldRefreshToken,
      newRefreshToken,
      userId,
      deviceInfo
    );

    Logger.debug(`Token refreshed for user ${user.email}`);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      expiresIn: 900 // 15 minutes in seconds
    };
  }

  async logout(refreshToken: string): Promise<void> {
    await this.refreshTokenService.revokeToken(refreshToken);
  }

  async logoutAll(userId: string): Promise<number> {
    return this.refreshTokenService.revokeAllUserTokens(userId);
  }

  async validateToken(token: string): Promise<any> {
    try {
      return verifyAccessToken(token);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  async getUserSessions(userId: string) {
    return this.refreshTokenService.getUserSessions(userId);
  }
}