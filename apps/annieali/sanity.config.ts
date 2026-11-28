import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
    basePath: "/studio",
    projectId,
    dataset,
    plugins: [structureTool(), visionTool()],
    schema: { types: schemaTypes },
});
