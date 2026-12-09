import { withPayload } from "@payloadcms/next/withPayload";
/**
 * @license
 * Copyright (c) 2026 Olasubomi Olubisi. All rights reserved.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 * Project: Portfolio
 * Author: Olasubomi Olubisi (firstaxel)
 * Website: https://olasubomi.is-a.dev
 */

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: false,
};

export default withPayload(nextConfig);

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
