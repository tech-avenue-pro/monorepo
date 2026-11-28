function requireEnv(name: string, value: string | undefined): string {
    if (!value) {
        throw new Error(`Missing ${name} in .env.local`);
    }
    return value;
}

export const projectId = requireEnv(
    "NEXT_PUBLIC_SANITY_PROJECT_ID",
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
);
export const dataset = requireEnv(
    "NEXT_PUBLIC_SANITY_DATASET",
    process.env.NEXT_PUBLIC_SANITY_DATASET,
);
