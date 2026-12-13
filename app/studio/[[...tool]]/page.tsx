import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { sanityEnabled } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!sanityEnabled) {
    return (
      <div style={{ fontFamily: "system-ui", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.6 }}>
        <h1>Admin panel not connected yet</h1>
        <p>Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> in your environment variables (see README) and redeploy. Until then the website uses the built-in content in <code>/content</code>.</p>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
