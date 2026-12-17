import "server-only";
import config from "@payload-config";
import { getPayload } from "payload";

import type { Project } from "@/lib/projects";
import type { PortfolioSettingsData } from "@/lib/site";
import { defaultPortfolioSettings } from "@/lib/site";
import type {
  Project as PayloadProject,
  PortfolioSetting,
} from "@/payload-types";

function settingsFromDoc(
  doc: PortfolioSetting | null | undefined
): PortfolioSettingsData {
  if (!doc) return defaultPortfolioSettings;
  const fallback = defaultPortfolioSettings;
  const strings = (
    items: { [key: string]: string | null | undefined }[] | null | undefined,
    key: string
  ): string[] =>
    items
      ?.map((item) => item[key])
      .filter(
        (value): value is string =>
          typeof value === "string" && value.length > 0
      ) ?? [];
  return {
    ...fallback,
    ...(doc.identity ?? {}),
    roles: strings(doc.roles, "role"),
    navigation:
      doc.navigation?.map((item) => ({
        name: item.name,
        href: item.href,
        menuOnly: item.menuOnly,
      })) ?? fallback.navigation,
    socials:
      doc.socials?.map((item) => ({
        label: item.label,
        href: item.href,
        showInMenu: item.showInMenu,
      })) ?? fallback.socials,
    about: {
      summary: doc.about?.summary ?? fallback.about.summary,
      paragraphs: strings(doc.about?.paragraphs, "text"),
    },
    services: {
      description: doc.services?.description ?? fallback.services.description,
      items:
        doc.services?.items?.map((item) => ({
          title: item.title,
          description: item.description,
          items: strings(item.items, "item"),
        })) ?? fallback.services.items,
    },
    techStack: {
      description: doc.techStack?.description ?? fallback.techStack.description,
      categories:
        doc.techStack?.categories?.map((category) => ({
          title: category.title,
          technologies:
            category.technologies?.map((tech) => ({
              name: tech.name,
              icon:
                (typeof tech.iconMedia === "object" && tech.iconMedia !== null
                  ? tech.iconMedia.url
                  : null) ??
                tech.icon ??
                "/logo.webp",
            })) ?? [],
        })) ?? fallback.techStack.categories,
    },
    contactMessage: doc.contactMessage ?? fallback.contactMessage,
    marqueeItems: strings(doc.marqueeItems, "text").length
      ? strings(doc.marqueeItems, "text")
      : fallback.marqueeItems,
  };
}

function projectFromDoc(doc: PayloadProject): Project {
  const images =
    doc.images
      ?.map((item) => {
        if (
          typeof item.media === "object" &&
          item.media !== null &&
          item.media.url
        )
          return item.media.url;
        return item.url;
      })
      .filter((image): image is string => Boolean(image)) ?? [];
  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title,
    type: doc.type,
    role: doc.role,
    tech: doc.tech?.map((item) => item.name) ?? [],
    description: doc.description,
    overview: doc.overview ?? "",
    challenge: doc.challenge ?? "",
    solution: doc.solution ?? "",
    stats: doc.stats?.map(({ value, label }) => ({ value, label })) ?? [],
    accent: doc.accent ?? "#C45D3E",
    myRole: doc.myRole?.map((item) => item.item) ?? [],
    images: images.length ? images : ["/og-image.png"],
    hoverImage:
      (typeof doc.hoverMedia === "object" && doc.hoverMedia !== null
        ? doc.hoverMedia.url
        : null) ??
      doc.hoverImage ??
      images[0] ??
      "/og-image.png",
    github: doc.github ?? "",
    liveUrl: doc.liveUrl ?? "",
  };
}

export async function getPortfolioContent(): Promise<{
  settings: PortfolioSettingsData;
  projects: Project[];
}> {
  try {
    const payload = (await getPayload({ config })) as any;
    const [settings, result] = await Promise.all([
      payload.findGlobal({ slug: "portfolio-settings", depth: 1, overrideAccess: true }),
      payload.find({
        collection: "projects",
        draft: false,
        depth: 1,
        limit: 100,
        sort: "order",
        overrideAccess: true,
      }),
    ]);
    return {
      settings: settingsFromDoc(settings),
      projects: result.docs.map(projectFromDoc),
    };
  } catch (error) {
    console.error("Unable to load portfolio content from Payload.", error);
    return { settings: defaultPortfolioSettings, projects: [] };
  }
}

export async function getPortfolioProject(
  slug: string
): Promise<Project | undefined> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "projects",
      draft: false,
      depth: 1,
      limit: 1,
      where: { slug: { equals: slug } },
      overrideAccess: true,
    });
    return result.docs[0] ? projectFromDoc(result.docs[0]) : undefined;
  } catch (error) {
    console.error("Unable to load portfolio project from Payload.", error);
    return undefined;
  }
}
