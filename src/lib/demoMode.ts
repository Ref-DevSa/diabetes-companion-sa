/**
 * Demo content switch (IMPLEMENTATION_PLAN.md Section 18, question 42).
 * While launch gate L1 is open, the live demo shows content that no healthcare professional has
 * reviewed. With VITE_DEMO_CONTENT=true, S5, S6 and S7 say so and show no "Content last reviewed" date.
 * Switch it off (or remove it) in Vercel once the medical review is recorded.
 * Read on every call, not once at start, so tests can switch it.
 */
export function isDemoContent(): boolean {
  return import.meta.env.VITE_DEMO_CONTENT === 'true';
}
