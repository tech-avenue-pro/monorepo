import { createClient } from "next-sanity";
import { dataset, projectId } from "../env";

export const apiVersion = "2025-01-01";

export const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
});
