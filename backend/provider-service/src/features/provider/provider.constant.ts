export const PRICING_TYPES = [
    'hourly',
    'fixed',
    'per_visit'
] as const;

export const TASK_SIZES = [
    'small',
    'medium',
    'large'
] as const;

export type PricingType = typeof PRICING_TYPES[number];
export type TaskSize = typeof TASK_SIZES[number];