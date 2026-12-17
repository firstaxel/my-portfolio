import { MigrateDownArgs, MigrateUpArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "portfolio_settings_services_items_items"
      DROP CONSTRAINT "portfolio_settings_services_items_items_parent_id_fk";
    ALTER TABLE "tech_stack_technologies"
      DROP CONSTRAINT "tech_stack_technologies_parent_id_fk";

    DO $$
    DECLARE
      table_name text;
      sequence_name text;
    BEGIN
      FOREACH table_name IN ARRAY ARRAY[
        'projects_tech',
        'projects_stats',
        'projects_my_role',
        'projects_images',
        'portfolio_settings_roles',
        'portfolio_settings_navigation',
        'portfolio_settings_socials',
        'portfolio_settings_about_paragraphs',
        'portfolio_settings_services_items_items',
        'portfolio_settings_services_items',
        'tech_stack_technologies',
        'portfolio_settings_tech_stack_categories',
        'portfolio_settings_marquee_items'
      ] LOOP
        sequence_name := table_name || '_id_seq';

        EXECUTE format('ALTER TABLE %I ALTER COLUMN id TYPE integer USING id::integer', table_name);
        EXECUTE format('ALTER TABLE %I ALTER COLUMN _parent_id TYPE integer USING _parent_id::integer', table_name);
        EXECUTE format('CREATE SEQUENCE IF NOT EXISTS %I', sequence_name);
        EXECUTE format('ALTER SEQUENCE %I OWNED BY %I.id', sequence_name, table_name);
        EXECUTE format(
          'ALTER TABLE %I ALTER COLUMN id SET DEFAULT nextval(%L::regclass)',
          table_name,
          sequence_name
        );
        EXECUTE format(
          'SELECT setval(%L::regclass, COALESCE(MAX(id), 0) + 1, false) FROM %I',
          sequence_name,
          table_name
        );
      END LOOP;
    END $$;

    ALTER TABLE "portfolio_settings_services_items_items"
      ADD CONSTRAINT "portfolio_settings_services_items_items_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "portfolio_settings_services_items"("id") ON DELETE CASCADE;
    ALTER TABLE "tech_stack_technologies"
      ADD CONSTRAINT "tech_stack_technologies_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "portfolio_settings_tech_stack_categories"("id") ON DELETE CASCADE;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "portfolio_settings_services_items_items"
      DROP CONSTRAINT "portfolio_settings_services_items_items_parent_id_fk";
    ALTER TABLE "tech_stack_technologies"
      DROP CONSTRAINT "tech_stack_technologies_parent_id_fk";

    DO $$
    DECLARE
      table_name text;
      sequence_name text;
    BEGIN
      FOREACH table_name IN ARRAY ARRAY[
        'projects_tech',
        'projects_stats',
        'projects_my_role',
        'projects_images',
        'portfolio_settings_roles',
        'portfolio_settings_navigation',
        'portfolio_settings_socials',
        'portfolio_settings_about_paragraphs',
        'portfolio_settings_services_items_items',
        'portfolio_settings_services_items',
        'tech_stack_technologies',
        'portfolio_settings_tech_stack_categories',
        'portfolio_settings_marquee_items'
      ] LOOP
        sequence_name := table_name || '_id_seq';

        EXECUTE format('ALTER TABLE %I ALTER COLUMN id DROP DEFAULT', table_name);
        EXECUTE format('DROP SEQUENCE IF EXISTS %I', sequence_name);
        EXECUTE format('ALTER TABLE %I ALTER COLUMN id TYPE varchar USING id::varchar', table_name);
        EXECUTE format('ALTER TABLE %I ALTER COLUMN _parent_id TYPE varchar USING _parent_id::varchar', table_name);
      END LOOP;
    END $$;

    ALTER TABLE "portfolio_settings_services_items_items"
      ADD CONSTRAINT "portfolio_settings_services_items_items_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "portfolio_settings_services_items"("id") ON DELETE CASCADE;
    ALTER TABLE "tech_stack_technologies"
      ADD CONSTRAINT "tech_stack_technologies_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "portfolio_settings_tech_stack_categories"("id") ON DELETE CASCADE;
  `);
}
