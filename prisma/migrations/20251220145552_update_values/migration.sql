-- CreateEnum
CREATE TYPE "EquipmentType" AS ENUM ('Firearm', 'Sword', 'Spike', 'Tool', 'HeavyWeaponry', 'Munition', 'Armor');

-- CreateEnum
CREATE TYPE "RegimentType" AS ENUM ('LineInfantry', 'LightInfantry', 'Artillery', 'Cavalry', 'Navy');

-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'Admin';

-- CreateTable
CREATE TABLE "Regiment" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "nickname" TEXT,
    "yearFormed" TIMESTAMP(3),
    "imageURL" TEXT,
    "imageCOA" TEXT,
    "manPower" INTEGER,
    "type" "RegimentType" NOT NULL,
    "description" TEXT,
    "nationId" UUID NOT NULL,

    CONSTRAINT "Regiment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Nation" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "leader" TEXT NOT NULL,
    "imageURL" TEXT,
    "capital" TEXT NOT NULL,
    "nationTypeId" UUID NOT NULL,

    CONSTRAINT "Nation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Equipment" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "imageURL" TEXT,
    "type" "EquipmentType" NOT NULL,

    CONSTRAINT "Equipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Campaign" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "imageURL" TEXT,
    "description" TEXT,
    "descriptionLong" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Battle" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "startDate" TIMESTAMP(3) NOT NULL,
    "imageURL" TEXT,
    "attackerVictory" BOOLEAN NOT NULL,
    "casualtiesAttackers" INTEGER,
    "casualtiesDefenders" INTEGER,
    "campaignId" UUID NOT NULL,

    CONSTRAINT "Battle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NationType" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "NationType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_RegimentToUser" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_RegimentToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RegimentEquipment" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_RegimentEquipment_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_Attackers" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_Attackers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_Defenders" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_Defenders_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RegimentCampaign" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_RegimentCampaign_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_AttackerRegiment" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_AttackerRegiment_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_DefenderRegiment" (
    "A" UUID NOT NULL,
    "B" UUID NOT NULL,

    CONSTRAINT "_DefenderRegiment_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Regiment_id_key" ON "Regiment"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Regiment_name_key" ON "Regiment"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Nation_id_key" ON "Nation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Nation_name_key" ON "Nation"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Equipment_id_key" ON "Equipment"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Equipment_name_key" ON "Equipment"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_id_key" ON "Campaign"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_name_key" ON "Campaign"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Battle_id_key" ON "Battle"("id");

-- CreateIndex
CREATE UNIQUE INDEX "NationType_id_key" ON "NationType"("id");

-- CreateIndex
CREATE UNIQUE INDEX "NationType_name_key" ON "NationType"("name");

-- CreateIndex
CREATE INDEX "_RegimentToUser_B_index" ON "_RegimentToUser"("B");

-- CreateIndex
CREATE INDEX "_RegimentEquipment_B_index" ON "_RegimentEquipment"("B");

-- CreateIndex
CREATE INDEX "_Attackers_B_index" ON "_Attackers"("B");

-- CreateIndex
CREATE INDEX "_Defenders_B_index" ON "_Defenders"("B");

-- CreateIndex
CREATE INDEX "_RegimentCampaign_B_index" ON "_RegimentCampaign"("B");

-- CreateIndex
CREATE INDEX "_AttackerRegiment_B_index" ON "_AttackerRegiment"("B");

-- CreateIndex
CREATE INDEX "_DefenderRegiment_B_index" ON "_DefenderRegiment"("B");

-- AddForeignKey
ALTER TABLE "Regiment" ADD CONSTRAINT "Regiment_nationId_fkey" FOREIGN KEY ("nationId") REFERENCES "Nation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Nation" ADD CONSTRAINT "Nation_nationTypeId_fkey" FOREIGN KEY ("nationTypeId") REFERENCES "NationType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Battle" ADD CONSTRAINT "Battle_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentToUser" ADD CONSTRAINT "_RegimentToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Regiment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentToUser" ADD CONSTRAINT "_RegimentToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentEquipment" ADD CONSTRAINT "_RegimentEquipment_A_fkey" FOREIGN KEY ("A") REFERENCES "Equipment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentEquipment" ADD CONSTRAINT "_RegimentEquipment_B_fkey" FOREIGN KEY ("B") REFERENCES "Regiment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Attackers" ADD CONSTRAINT "_Attackers_A_fkey" FOREIGN KEY ("A") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Attackers" ADD CONSTRAINT "_Attackers_B_fkey" FOREIGN KEY ("B") REFERENCES "Nation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Defenders" ADD CONSTRAINT "_Defenders_A_fkey" FOREIGN KEY ("A") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Defenders" ADD CONSTRAINT "_Defenders_B_fkey" FOREIGN KEY ("B") REFERENCES "Nation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentCampaign" ADD CONSTRAINT "_RegimentCampaign_A_fkey" FOREIGN KEY ("A") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegimentCampaign" ADD CONSTRAINT "_RegimentCampaign_B_fkey" FOREIGN KEY ("B") REFERENCES "Regiment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackerRegiment" ADD CONSTRAINT "_AttackerRegiment_A_fkey" FOREIGN KEY ("A") REFERENCES "Battle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackerRegiment" ADD CONSTRAINT "_AttackerRegiment_B_fkey" FOREIGN KEY ("B") REFERENCES "Regiment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DefenderRegiment" ADD CONSTRAINT "_DefenderRegiment_A_fkey" FOREIGN KEY ("A") REFERENCES "Battle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DefenderRegiment" ADD CONSTRAINT "_DefenderRegiment_B_fkey" FOREIGN KEY ("B") REFERENCES "Regiment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
