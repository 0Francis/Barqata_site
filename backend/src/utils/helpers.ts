export function generatePagination(page: number, limit: number, total: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    hasNext: page < Math.ceil(total / limit),
    hasPrev: page > 1
  };
}

export function sanitizeUser(user: any) {
  const { password, ...sanitized } = user;
  return sanitized;
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function calculateAverage(readings: any[], field: string): number {
  const values = readings
    .map(r => r[field])
    .filter(val => val !== null && val !== undefined);
  
  if (values.length === 0) return 0;
  
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}