import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import {
  type CloudflareContext,
  getCloudflareContext,
} from "@opennextjs/cloudflare";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { r2Storage } from "@payloadcms/storage-r2";
import { buildConfig } from "payload";
import type { GetPlatformProxyOptions } from "wrangler";

import { Folders } from "./collections/Folders";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";
import { Tags } from "./collections/Tags";
import { Users } from "./collections/Users";
import { PortfolioSettings } from "./globals/PortfolioSettings";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const isPayloadCLI = process.argv.some((argument) =>
  path.normalize(argument).endsWith(path.join("payload", "bin.js"))
);
const isProduction = process.env.NODE_ENV === "production";

const cloudflare =
  isPayloadCLI || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true });

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(__dirname),
    },
  },
  collections: [Users, Media, Folders, Tags, Projects],
  globals: [PortfolioSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: !isProduction
        ? process.env.DATABASE_URL
        : process.env.PROD_DATABASE_URL,
      max: 20,
    },
  }),
  storage: [
    r2Storage({
      bucket: cloudflare.env.MEDIA_BUCKET,
      collections: { media: true },
    }),
  ],
  localization: {
    locales: [{ code: "en", label: "English" }],
    fallback: true,
    defaultLocale: "en",
  },
});

function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(
    /* webpackIgnore: true */ `${"__wrangler".replaceAll("_", "")}`
  ).then(({ getPlatformProxy }) =>
    getPlatformProxy({
      environment: process.env.CLOUDFLARE_ENV,
      remoteBindings: isProduction,
    } satisfies GetPlatformProxyOptions)
  );
}
