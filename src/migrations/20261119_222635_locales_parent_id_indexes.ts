import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'

import { sql } from '@payloadcms/db-sqlite'

// The 3.94 schema (the baseline) indexes _parent_id on every localized
// collection's locales table, but production's schema was pushed before those
// indexes existed and never received them. IF NOT EXISTS makes this a no-op on
// any database the baseline built itself.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`faq_locales_parent_id_idx\` ON \`faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`landings_locales_parent_id_idx\` ON \`landings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`services_locales_parent_id_idx\` ON \`services_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`team_locales_parent_id_idx\` ON \`team_locales\` (\`_parent_id\`);`)
}

// Nothing to undo: the indexes belong to the baseline's schema, and dropping
// them would leave every database short of the committed snapshot.
export async function down(_args: MigrateDownArgs): Promise<void> {}
