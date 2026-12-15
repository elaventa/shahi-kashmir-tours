"use client";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  title: "Shahi Kashmir — Admin",
  projectId: projectId || "missing",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title("Content").items([
          S.listItem().title("Site settings").id("siteSettings")
            .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
          S.divider(),
          S.documentTypeListItem("tourPackage").title("Tour packages"),
          S.documentTypeListItem("groupTour").title("Group tours"),
          S.documentTypeListItem("destination").title("Destinations"),
          S.documentTypeListItem("article").title("Travel guide"),
          S.documentTypeListItem("review").title("Guest reviews"),
          S.documentTypeListItem("faq").title("FAQs"),
          S.documentTypeListItem("policyPage").title("Policy pages"),
        ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
