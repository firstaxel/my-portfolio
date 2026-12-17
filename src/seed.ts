import { getPayload } from "payload";

import { seedProjects } from "./lib/projects";
import { defaultPortfolioSettings } from "./lib/site";
import config from "./payload.config";

const payload = await getPayload({ config });
const seed = defaultPortfolioSettings;

try {
  const settings = await payload.findGlobal({
    slug: "portfolio-settings",
    depth: 0,
    overrideAccess: true,
  });

  if (!settings.identity?.name) {
    await payload.updateGlobal({
      slug: "portfolio-settings",
      overrideAccess: true,
      data: {
        identity: {
          name: seed.name,
          firstName: seed.firstName,
          lastName: seed.lastName,
          handle: seed.handle,
          brand: seed.brand,
          email: seed.email,
          location: seed.location,
          timeZone: seed.timeZone,
          timeZoneLabel: seed.timeZoneLabel,
          url: seed.url,
          tagline: seed.tagline,
        },
        roles: seed.roles.map((role) => ({ role })),
        navigation: seed.navigation,
        socials: seed.socials,
        about: {
          summary: seed.about.summary,
          paragraphs: seed.about.paragraphs.map((text) => ({ text })),
        },
        services: {
          description: seed.services.description,
          items: seed.services.items.map((item) => ({
            ...item,
            items: item.items.map((value) => ({ item: value })),
          })),
        },
        techStack: {
          description: seed.techStack.description,
          categories: seed.techStack.categories.map((category) => ({
            ...category,
            technologies: category.technologies,
          })),
        },
        contactMessage: seed.contactMessage,
        marqueeItems: seed.marqueeItems.map((text) => ({ text })),
      },
    });
    payload.logger.info("Seeded Portfolio Settings.");
  } else {
    payload.logger.info(
      "Portfolio Settings already has content; leaving it unchanged."
    );
  }

  for (const project of seedProjects) {
    const existing = await payload.find({
      collection: "projects",
      limit: 1,
      draft: true,
      depth: 0,
      where: { slug: { equals: project.slug } },
      overrideAccess: true,
    });

    if (existing.totalDocs > 0) continue;

    await payload.create({
      collection: "projects",
      overrideAccess: true,
      draft: false,
      data: {
        title: project.title,
        slug: project.slug,
        order: Number(project.id),
        type: project.type,
        role: project.role,
        description: project.description,
        overview: project.overview,
        challenge: project.challenge,
        solution: project.solution,
        accent: project.accent,
        tech: project.tech.map((name) => ({ name })),
        stats: project.stats,
        myRole: project.myRole.map((item) => ({ item })),
        images: project.images.map((url) => ({ url })),
        hoverImage: project.hoverImage,
        github: project.github,
        liveUrl: project.liveUrl,
        _status: "published",
      },
    });
    payload.logger.info(`Seeded project: ${project.title}`);
  }
} catch (error) {
  payload.logger.error({ err: error, msg: "Portfolio seed failed." });
  process.exitCode = 1;
} finally {
  await payload.destroy();
}
