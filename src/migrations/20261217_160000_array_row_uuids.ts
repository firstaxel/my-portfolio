import { MigrateDownArgs, MigrateUpArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "projects_tech" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "projects_stats" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "projects_my_role" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "projects_images" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_roles" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_navigation" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_socials" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_about_paragraphs" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_services_items_items" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_services_items" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "tech_stack_technologies" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_tech_stack_categories" ADD COLUMN IF NOT EXISTS "_uuid" varchar;
    ALTER TABLE "portfolio_settings_marquee_items" ADD COLUMN IF NOT EXISTS "_uuid" varchar;

    UPDATE "projects_tech" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "projects_stats" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "projects_my_role" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "projects_images" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_roles" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_navigation" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_socials" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_about_paragraphs" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_services_items_items" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_services_items" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "tech_stack_technologies" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_tech_stack_categories" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
    UPDATE "portfolio_settings_marquee_items" SET "_uuid" = gen_random_uuid()::text WHERE "_uuid" IS NULL;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "projects_tech" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "projects_stats" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "projects_my_role" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "projects_images" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_roles" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_navigation" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_socials" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_about_paragraphs" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_services_items_items" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_services_items" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "tech_stack_technologies" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_tech_stack_categories" DROP COLUMN IF EXISTS "_uuid";
    ALTER TABLE "portfolio_settings_marquee_items" DROP COLUMN IF EXISTS "_uuid";
  `);
}
