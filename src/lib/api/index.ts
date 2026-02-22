// Barrel file — re-exports everything so consumers can still import from '@/lib/api'
export * from './types';
export * from './config';
export * from './blogs';
export * from './products';
export * from './categories';
export * from './reviews';
// Do not export './customers' here as it contains server-only code (cookies)


