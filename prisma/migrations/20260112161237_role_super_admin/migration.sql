/*
  Warnings:

  - You are about to drop the column `imageURL` on the `Battle` table. All the data in the column will be lost.
  - Made the column `description` on table `NationType` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'HeadAdmin';

-- AlterTable
ALTER TABLE "Battle" DROP COLUMN "imageURL";

-- AlterTable
ALTER TABLE "NationType" ALTER COLUMN "description" SET NOT NULL;
