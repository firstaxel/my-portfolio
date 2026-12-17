import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // No legacy array or block row IDs need conversion.
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
