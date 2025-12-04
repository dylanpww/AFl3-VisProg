/*
  Warnings:

  - Added the required column `menu_name` to the `orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "orders" ADD COLUMN     "menu_name" VARCHAR(255) NOT NULL;
