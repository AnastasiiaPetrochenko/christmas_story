-- CreateEnum
CREATE TYPE "SantaStatus" AS ENUM ('OPEN', 'DRAWN');

-- CreateTable
CREATE TABLE "SantaGroup" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "description" VARCHAR(500),
    "inviteCode" VARCHAR(16) NOT NULL,
    "budgetAmount" INTEGER,
    "currency" CHAR(3),
    "exchangeDate" DATE,
    "status" "SantaStatus" NOT NULL DEFAULT 'OPEN',
    "drawnAt" TIMESTAMP(3),
    "ownerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SantaGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SantaMember" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "recipientId" TEXT,
    "giftSent" BOOLEAN NOT NULL DEFAULT false,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SantaMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SantaWish" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "title" VARCHAR(120) NOT NULL,
    "url" VARCHAR(500),
    "note" VARCHAR(300),

    CONSTRAINT "SantaWish_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SantaExclusion" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "memberAId" TEXT NOT NULL,
    "memberBId" TEXT NOT NULL,

    CONSTRAINT "SantaExclusion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SantaMessage" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "fromMemberId" TEXT NOT NULL,
    "toMemberId" TEXT NOT NULL,
    "body" VARCHAR(1000) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SantaMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SantaGroup_inviteCode_key" ON "SantaGroup"("inviteCode");

-- CreateIndex
CREATE INDEX "SantaGroup_ownerId_idx" ON "SantaGroup"("ownerId");

-- CreateIndex
CREATE UNIQUE INDEX "SantaMember_recipientId_key" ON "SantaMember"("recipientId");

-- CreateIndex
CREATE INDEX "SantaMember_userId_idx" ON "SantaMember"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SantaMember_groupId_userId_key" ON "SantaMember"("groupId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "SantaWish_memberId_position_key" ON "SantaWish"("memberId", "position");

-- CreateIndex
CREATE INDEX "SantaExclusion_groupId_idx" ON "SantaExclusion"("groupId");

-- CreateIndex
CREATE UNIQUE INDEX "SantaExclusion_memberAId_memberBId_key" ON "SantaExclusion"("memberAId", "memberBId");

-- CreateIndex
CREATE INDEX "SantaMessage_fromMemberId_toMemberId_createdAt_idx" ON "SantaMessage"("fromMemberId", "toMemberId", "createdAt");

-- AddForeignKey
ALTER TABLE "SantaGroup" ADD CONSTRAINT "SantaGroup_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMember" ADD CONSTRAINT "SantaMember_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "SantaGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMember" ADD CONSTRAINT "SantaMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMember" ADD CONSTRAINT "SantaMember_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES "SantaMember"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaWish" ADD CONSTRAINT "SantaWish_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "SantaMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaExclusion" ADD CONSTRAINT "SantaExclusion_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "SantaGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaExclusion" ADD CONSTRAINT "SantaExclusion_memberAId_fkey" FOREIGN KEY ("memberAId") REFERENCES "SantaMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaExclusion" ADD CONSTRAINT "SantaExclusion_memberBId_fkey" FOREIGN KEY ("memberBId") REFERENCES "SantaMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMessage" ADD CONSTRAINT "SantaMessage_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "SantaGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMessage" ADD CONSTRAINT "SantaMessage_fromMemberId_fkey" FOREIGN KEY ("fromMemberId") REFERENCES "SantaMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SantaMessage" ADD CONSTRAINT "SantaMessage_toMemberId_fkey" FOREIGN KEY ("toMemberId") REFERENCES "SantaMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Domain rules the Prisma schema can't express.
ALTER TABLE "SantaGroup" ADD CONSTRAINT "SantaGroup_budget_check" CHECK ("budgetAmount" IS NULL OR "budgetAmount" > 0);
ALTER TABLE "SantaMember" ADD CONSTRAINT "SantaMember_not_self_check" CHECK ("recipientId" IS NULL OR "recipientId" <> "id");
ALTER TABLE "SantaExclusion" ADD CONSTRAINT "SantaExclusion_distinct_check" CHECK ("memberAId" <> "memberBId");
