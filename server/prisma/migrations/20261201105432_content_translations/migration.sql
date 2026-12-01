-- AlterTable
ALTER TABLE "Country" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "CountryFact" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "Dish" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "Greeting" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "Recipe" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "RecipeIngredient" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "RecipeStep" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "Tradition" ADD COLUMN     "translations" JSONB;
