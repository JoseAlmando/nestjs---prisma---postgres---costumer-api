-- DropForeignKey
ALTER TABLE "Address" DROP CONSTRAINT "Address_costumerId_fkey";

-- AlterTable
ALTER TABLE "Address" ALTER COLUMN "alias" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Address" ADD CONSTRAINT "Address_costumerId_fkey" FOREIGN KEY ("costumerId") REFERENCES "Costumer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
