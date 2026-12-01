-- AlterTable
ALTER TABLE "GameSession" ADD COLUMN     "challengeId" TEXT,
ADD COLUMN     "guestId" VARCHAR(40);

-- CreateTable
CREATE TABLE "DailyChallenge" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "number" INTEGER NOT NULL,
    "questions" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DailyChallenge_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DailyChallenge_date_key" ON "DailyChallenge"("date");

-- CreateIndex
CREATE UNIQUE INDEX "DailyChallenge_number_key" ON "DailyChallenge"("number");

-- CreateIndex
CREATE INDEX "GameSession_guestId_idx" ON "GameSession"("guestId");

-- CreateIndex
CREATE UNIQUE INDEX "GameSession_challengeId_userId_key" ON "GameSession"("challengeId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "GameSession_challengeId_guestId_key" ON "GameSession"("challengeId", "guestId");

-- AddForeignKey
ALTER TABLE "GameSession" ADD CONSTRAINT "GameSession_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "DailyChallenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- A daily attempt must belong to an account or a guest.
ALTER TABLE "GameSession" ADD CONSTRAINT "GameSession_daily_owner_check" CHECK ("challengeId" IS NULL OR "userId" IS NOT NULL OR "guestId" IS NOT NULL);
