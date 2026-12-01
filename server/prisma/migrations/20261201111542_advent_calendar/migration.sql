-- CreateTable
CREATE TABLE "AdventDay" (
    "day" INTEGER NOT NULL,
    "traditionId" TEXT NOT NULL,

    CONSTRAINT "AdventDay_pkey" PRIMARY KEY ("day")
);

-- CreateTable
CREATE TABLE "AdventOpen" (
    "userId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "day" INTEGER NOT NULL,
    "openedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdventOpen_pkey" PRIMARY KEY ("userId","year","day")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdventDay_traditionId_key" ON "AdventDay"("traditionId");

-- AddForeignKey
ALTER TABLE "AdventDay" ADD CONSTRAINT "AdventDay_traditionId_fkey" FOREIGN KEY ("traditionId") REFERENCES "Tradition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdventOpen" ADD CONSTRAINT "AdventOpen_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Doors are numbered 1–24.
ALTER TABLE "AdventDay" ADD CONSTRAINT "AdventDay_day_range_check" CHECK ("day" BETWEEN 1 AND 24);
ALTER TABLE "AdventOpen" ADD CONSTRAINT "AdventOpen_day_range_check" CHECK ("day" BETWEEN 1 AND 24);
