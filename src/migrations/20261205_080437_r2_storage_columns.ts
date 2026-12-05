import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ALTER COLUMN "author" SET DEFAULT 'The EDUSIGHT team';
  ALTER TABLE "_posts_v" ALTER COLUMN "version_author" SET DEFAULT 'The EDUSIGHT team';
  ALTER TABLE "about" ALTER COLUMN "headline" SET DEFAULT 'Meet the EDUSIGHT team.';
  ALTER TABLE "site_settings" ALTER COLUMN "socials_linkedin" SET DEFAULT '';
  ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  ALTER TABLE "private_files" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ALTER COLUMN "author" SET DEFAULT 'Bhavana Sood';
  ALTER TABLE "_posts_v" ALTER COLUMN "version_author" SET DEFAULT 'Bhavana Sood';
  ALTER TABLE "about" ALTER COLUMN "headline" SET DEFAULT 'Hi, I’m Bhavana.';
  ALTER TABLE "site_settings" ALTER COLUMN "socials_linkedin" SET DEFAULT 'https://www.linkedin.com/in/bhavanasood/';
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  ALTER TABLE "private_files" DROP COLUMN IF EXISTS "_objectkey";`)
}
