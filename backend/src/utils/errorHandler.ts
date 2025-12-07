import { FastifyReply } from 'fastify';
import { Logger } from './logger';

/**
 * Centralized Error Handler
 * Logs full error details internally but returns sanitized messages to users
 */

// Generic error messages for different HTTP status codes
const GENERIC_MESSAGES: Record<number, string> = {
  400: 'Invalid request. Please check your input and try again.',
  401: 'Authentication failed. Please try again.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  409: 'A conflict occurred. Please try again.',
  422: 'Unable to process your request. Please check your input.',
  429: 'Too many requests. Please wait and try again.',
  500: 'An unexpected error occurred. Please try again.',
  503: 'Service temporarily unavailable. Please try again later.'
};

// Errors that are safe to show to users (non-sensitive)
const SAFE_ERROR_PATTERNS = [
  'Invalid email or password',
  'User with this email already exists',
  'Invalid refresh token',
  'User not found',
  'Refresh token is required',
  'Validation failed',
  'Storage booking not found',
  'Storage not found',
  'Sensor not found',
  'Unauthorized',
  'Forbidden'
];

/**
 * Check if an error message is safe to expose to users
 */
function isSafeError(message: string): boolean {
  return SAFE_ERROR_PATTERNS.some(pattern => 
    message.toLowerCase().includes(pattern.toLowerCase())
  );
}

/**
 * Get a sanitized error message for the user
 */
function getSanitizedMessage(error: any, statusCode: number): string {
  const errorMessage = error?.message || '';
  
  // If it's a known safe error, return it
  if (isSafeError(errorMessage)) {
    return errorMessage;
  }
  
  // Otherwise return a generic message based on status code
  return GENERIC_MESSAGES[statusCode] || GENERIC_MESSAGES[500];
}

/**
 * Handle and respond to errors in a standardized way
 * @param reply - Fastify reply object
 * @param error - The error that occurred
 * @param context - Context string for logging (e.g., 'Login', 'Create sensor')
 * @param statusCode - HTTP status code to return (default: 500)
 */
export function handleError(
  reply: FastifyReply,
  error: any,
  context: string,
  statusCode: number = 500
): void {
  // Log the full error internally
  Logger.error(`${context} failed`, {
    message: error?.message,
    stack: error?.stack,
    name: error?.name,
    code: error?.code
  });

  // Return sanitized message to user
  const sanitizedMessage = getSanitizedMessage(error, statusCode);
  
  reply.status(statusCode).send({
    success: false,
    error: sanitizedMessage
  });
}

/**
 * Handle validation errors specifically
 */
export function handleValidationError(
  reply: FastifyReply,
  details: any[],
  context: string
): void {
  Logger.warn(`${context} validation failed`, { details });
  
  reply.status(400).send({
    success: false,
    error: 'Validation failed',
    details
  });
}

/**
 * Handle not found errors
 */
export function handleNotFoundError(
  reply: FastifyReply,
  resource: string,
  context: string
): void {
  Logger.warn(`${context}: ${resource} not found`);
  
  reply.status(404).send({
    success: false,
    error: `${resource} not found`
  });
}

/**
 * Handle unauthorized errors
 */
export function handleUnauthorizedError(
  reply: FastifyReply,
  context: string
): void {
  Logger.warn(`${context}: Unauthorized access attempt`);
  
  reply.status(401).send({
    success: false,
    error: 'Authentication failed. Please try again.'
  });
}

/**
 * Handle forbidden errors
 */
export function handleForbiddenError(
  reply: FastifyReply,
  context: string
): void {
  Logger.warn(`${context}: Forbidden access attempt`);
  
  reply.status(403).send({
    success: false,
    error: 'You do not have permission to perform this action.'
  });
}
