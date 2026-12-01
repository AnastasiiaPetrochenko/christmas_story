import { randomBytes } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { realtime } from '../../realtime/socket.js';
import { HttpError } from '../../utils/http-error.js';
import { publicUserSelect } from '../users/user.select.js';
import { drawCycle } from './santa.draw.js';
import type { GroupInput, WishInput } from './santa.schemas.js';

export const MIN_MEMBERS = 3;
export const MAX_MEMBERS = 50;

/** Unambiguous invite alphabet (no 0/O, 1/I/L). */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newInviteCode() {
  const bytes = randomBytes(10);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
}

const wishSelect = { id: true, title: true, url: true, note: true } as const;
const wishesOrdered = { orderBy: { position: 'asc' as const }, select: wishSelect };

/** Loads the caller's membership or fails with 404 (non-members can't tell the group exists). */
async function membership(groupId: string, userId: string) {
  const member = await prisma.santaMember.findUnique({
    where: { groupId_userId: { groupId, userId } },
    select: { id: true, recipientId: true, group: { select: { id: true, ownerId: true, status: true, name: true } } },
  });
  if (!member) throw HttpError.notFound('Group');
  return member;
}

async function ownerMembership(groupId: string, userId: string) {
  const m = await membership(groupId, userId);
  if (m.group.ownerId !== userId) throw HttpError.forbidden('Only the organiser can do that');
  return m;
}

function assertOpen(status: string) {
  if (status !== 'OPEN') throw HttpError.conflict('The names have already been drawn');
}

// ───────────────────────────── Groups ─────────────────────────────

export async function listMyGroups(userId: string) {
  const memberships = await prisma.santaMember.findMany({
    where: { userId },
    orderBy: { joinedAt: 'desc' },
    select: {
      giftSent: true,
      recipient: { select: { user: { select: publicUserSelect } } },
      group: {
        select: {
          id: true,
          name: true,
          status: true,
          exchangeDate: true,
          budgetAmount: true,
          currency: true,
          ownerId: true,
          _count: { select: { members: true } },
        },
      },
    },
  });
  return memberships.map(({ group, recipient, giftSent }) => {
    const { _count, ownerId, ...g } = group;
    return { ...g, memberCount: _count.members, isOwner: ownerId === userId, recipient: recipient?.user ?? null, giftSent };
  });
}

export async function createGroup(userId: string, input: GroupInput) {
  const group = await prisma.santaGroup.create({
    data: {
      name: input.name,
      description: input.description || null,
      budgetAmount: input.budgetAmount ?? null,
      currency: input.budgetAmount ? input.currency ?? 'EUR' : null,
      exchangeDate: input.exchangeDate ? new Date(input.exchangeDate) : null,
      inviteCode: newInviteCode(),
      ownerId: userId,
      members: { create: { userId } },
    },
    select: { id: true },
  });
  return getGroup(group.id, userId);
}

/** Everything a member may see. Assignments of other members are never included. */
export async function getGroup(groupId: string, userId: string) {
  const me = await membership(groupId, userId);
  const group = await prisma.santaGroup.findUniqueOrThrow({
    where: { id: groupId },
    select: {
      id: true,
      name: true,
      description: true,
      inviteCode: true,
      budgetAmount: true,
      currency: true,
      exchangeDate: true,
      status: true,
      drawnAt: true,
      ownerId: true,
      createdAt: true,
      members: {
        orderBy: { joinedAt: 'asc' },
        select: { id: true, joinedAt: true, user: { select: publicUserSelect }, _count: { select: { wishes: true } } },
      },
      exclusions: { select: { id: true, memberAId: true, memberBId: true } },
    },
  });

  const self = await prisma.santaMember.findUniqueOrThrow({
    where: { id: me.id },
    select: {
      id: true,
      giftSent: true,
      wishes: wishesOrdered,
      recipient: { select: { id: true, user: { select: publicUserSelect }, wishes: wishesOrdered } },
      santa: { select: { giftSent: true } },
    },
  });

  const isOwner = group.ownerId === userId;
  const { ownerId, members, exclusions, ...rest } = group;
  return {
    ...rest,
    isOwner,
    minMembers: MIN_MEMBERS,
    members: members.map((m) => ({
      id: m.id,
      user: m.user,
      joinedAt: m.joinedAt,
      isOwner: m.user.id === ownerId,
      isMe: m.id === me.id,
      wishCount: m._count.wishes,
    })),
    // Exclusions are organiser-only configuration.
    exclusions: isOwner ? exclusions : [],
    me: {
      memberId: self.id,
      wishes: self.wishes,
      giftSent: self.giftSent,
      recipient: self.recipient,
      /** Whether *my* Secret Santa has marked my gift as sent (identity stays hidden). */
      giftOnItsWay: self.santa?.giftSent ?? false,
    },
  };
}

export async function updateGroup(groupId: string, userId: string, input: Partial<GroupInput>) {
  await ownerMembership(groupId, userId);
  const data: Prisma.SantaGroupUpdateInput = {};
  if (input.name !== undefined) data.name = input.name;
  if (input.description !== undefined) data.description = input.description || null;
  if (input.budgetAmount !== undefined) {
    data.budgetAmount = input.budgetAmount ?? null;
    data.currency = input.budgetAmount ? input.currency ?? 'EUR' : null;
  } else if (input.currency !== undefined) data.currency = input.currency;
  if (input.exchangeDate !== undefined) data.exchangeDate = input.exchangeDate ? new Date(input.exchangeDate) : null;
  await prisma.santaGroup.update({ where: { id: groupId }, data });
  notifyGroup(groupId, 'updated');
  return getGroup(groupId, userId);
}

export async function deleteGroup(groupId: string, userId: string) {
  await ownerMembership(groupId, userId);
  const memberUserIds = await groupUserIds(groupId);
  await prisma.santaGroup.delete({ where: { id: groupId } });
  memberUserIds.forEach((id) => realtime.toUser(id, 'santa:changed', { groupId, reason: 'deleted' }));
}

// ───────────────────────────── Invites ─────────────────────────────

export async function invitePreview(code: string, userId?: string) {
  const group = await prisma.santaGroup.findUnique({
    where: { inviteCode: code.toUpperCase() },
    select: {
      id: true,
      name: true,
      description: true,
      budgetAmount: true,
      currency: true,
      exchangeDate: true,
      status: true,
      owner: { select: publicUserSelect },
      _count: { select: { members: true } },
      members: userId ? { where: { userId }, select: { id: true } } : false,
    },
  });
  if (!group) throw HttpError.notFound('Invitation');
  const { _count, members, ...rest } = group;
  return { ...rest, memberCount: _count.members, alreadyMember: Boolean(members?.length) };
}

export async function joinGroup(code: string, userId: string) {
  const group = await prisma.santaGroup.findUnique({
    where: { inviteCode: code.toUpperCase() },
    select: { id: true, status: true, _count: { select: { members: true } } },
  });
  if (!group) throw HttpError.notFound('Invitation');
  const existing = await prisma.santaMember.findUnique({ where: { groupId_userId: { groupId: group.id, userId } } });
  if (existing) return { groupId: group.id };
  assertOpen(group.status);
  if (group._count.members >= MAX_MEMBERS) throw HttpError.conflict(`A group can have at most ${MAX_MEMBERS} members`);
  await prisma.santaMember.create({ data: { groupId: group.id, userId } });
  notifyGroup(group.id, 'member-joined');
  return { groupId: group.id };
}

export async function regenerateInvite(groupId: string, userId: string) {
  await ownerMembership(groupId, userId);
  const { inviteCode } = await prisma.santaGroup.update({ where: { id: groupId }, data: { inviteCode: newInviteCode() }, select: { inviteCode: true } });
  return { inviteCode };
}

/** Owner removes a member, or a member leaves — only before the draw. */
export async function removeMember(groupId: string, memberId: string, userId: string) {
  const me = await membership(groupId, userId);
  assertOpen(me.group.status);
  const isSelf = me.id === memberId;
  if (!isSelf && me.group.ownerId !== userId) throw HttpError.forbidden('Only the organiser can remove members');
  const target = await prisma.santaMember.findFirst({ where: { id: memberId, groupId }, select: { userId: true } });
  if (!target) throw HttpError.notFound('Member');
  if (target.userId === me.group.ownerId) throw HttpError.badRequest('The organiser can’t leave — delete the group instead');
  await prisma.santaMember.delete({ where: { id: memberId } });
  realtime.toUser(target.userId, 'santa:changed', { groupId, reason: 'removed' });
  notifyGroup(groupId, 'member-left');
}

// ───────────────────────────── Wishlist & gift ─────────────────────────────

export async function replaceWishlist(groupId: string, userId: string, wishes: WishInput[]) {
  const me = await membership(groupId, userId);
  await prisma.$transaction([
    prisma.santaWish.deleteMany({ where: { memberId: me.id } }),
    prisma.santaWish.createMany({
      data: wishes.map((w, position) => ({ memberId: me.id, position, title: w.title, url: w.url || null, note: w.note || null })),
    }),
  ]);
  // My Secret Santa sees my wishlist live.
  const santa = await prisma.santaMember.findUnique({ where: { recipientId: me.id }, select: { userId: true } });
  if (santa) realtime.toUser(santa.userId, 'santa:changed', { groupId, reason: 'wishlist' });
  notifyGroup(groupId, 'wishlist', userId);
  return prisma.santaWish.findMany({ where: { memberId: me.id }, ...wishesOrdered });
}

export async function setGiftSent(groupId: string, userId: string, giftSent: boolean) {
  const me = await membership(groupId, userId);
  if (!me.recipientId) throw HttpError.conflict('Names haven’t been drawn yet');
  await prisma.santaMember.update({ where: { id: me.id }, data: { giftSent } });
  const recipient = await prisma.santaMember.findUnique({ where: { id: me.recipientId }, select: { userId: true } });
  if (recipient) realtime.toUser(recipient.userId, 'santa:changed', { groupId, reason: 'gift' });
  return { giftSent };
}

// ───────────────────────────── Exclusions & draw ─────────────────────────────

export async function addExclusion(groupId: string, userId: string, a: string, b: string) {
  const me = await ownerMembership(groupId, userId);
  assertOpen(me.group.status);
  if (a === b) throw HttpError.badRequest('Choose two different members');
  const count = await prisma.santaMember.count({ where: { groupId, id: { in: [a, b] } } });
  if (count !== 2) throw HttpError.badRequest('Both people must be members of this group');
  const [memberAId, memberBId] = a < b ? [a, b] : [b, a];
  return prisma.santaExclusion.upsert({
    where: { memberAId_memberBId: { memberAId, memberBId } },
    create: { groupId, memberAId, memberBId },
    update: {},
    select: { id: true, memberAId: true, memberBId: true },
  });
}

export async function removeExclusion(groupId: string, userId: string, exclusionId: string) {
  const me = await ownerMembership(groupId, userId);
  assertOpen(me.group.status);
  await prisma.santaExclusion.deleteMany({ where: { id: exclusionId, groupId } });
}

export async function draw(groupId: string, userId: string) {
  const me = await ownerMembership(groupId, userId);
  assertOpen(me.group.status);
  const [members, exclusions] = await Promise.all([
    prisma.santaMember.findMany({ where: { groupId }, select: { id: true } }),
    prisma.santaExclusion.findMany({ where: { groupId }, select: { memberAId: true, memberBId: true } }),
  ]);
  if (members.length < MIN_MEMBERS) throw HttpError.badRequest(`You need at least ${MIN_MEMBERS} people to draw names`);

  const assignment = drawCycle(
    members.map((m) => m.id),
    exclusions.map((e) => [e.memberAId, e.memberBId]),
  );
  if (!assignment) {
    throw new HttpError(422, 'No valid draw is possible with these exclusions — remove one and try again', 'DRAW_IMPOSSIBLE');
  }

  await prisma.$transaction(
    async (tx) => {
      // Guard against a concurrent draw.
      const { count } = await tx.santaGroup.updateMany({ where: { id: groupId, status: 'OPEN' }, data: { status: 'DRAWN', drawnAt: new Date() } });
      if (count === 0) throw HttpError.conflict('The names have already been drawn');
      for (const [giver, recipient] of assignment) {
        await tx.santaMember.update({ where: { id: giver }, data: { recipientId: recipient } });
      }
    },
    { timeout: 30_000 },
  );

  notifyGroup(groupId, 'drawn');
  return getGroup(groupId, userId);
}

/** Organiser undoes the draw (e.g. someone was missing). Clears pairs and chats. */
export async function undoDraw(groupId: string, userId: string) {
  const me = await ownerMembership(groupId, userId);
  if (me.group.status !== 'DRAWN') throw HttpError.conflict('Names haven’t been drawn yet');
  await prisma.$transaction([
    prisma.santaMessage.deleteMany({ where: { groupId } }),
    prisma.santaMember.updateMany({ where: { groupId }, data: { recipientId: null, giftSent: false } }),
    prisma.santaGroup.update({ where: { id: groupId }, data: { status: 'OPEN', drawnAt: null } }),
  ]);
  notifyGroup(groupId, 'undrawn');
  return getGroup(groupId, userId);
}

// ───────────────────────────── Anonymous chat ─────────────────────────────

export type ChatWith = 'recipient' | 'santa';

/** Resolves the other side of a chat. Who "santa" is stays server-side only. */
async function counterpart(groupId: string, userId: string, withWhom: ChatWith) {
  const me = await membership(groupId, userId);
  if (me.group.status !== 'DRAWN') throw HttpError.conflict('Chats open once names are drawn');
  const other =
    withWhom === 'recipient'
      ? me.recipientId
        ? await prisma.santaMember.findUnique({ where: { id: me.recipientId }, select: { id: true, userId: true } })
        : null
      : await prisma.santaMember.findUnique({ where: { recipientId: me.id }, select: { id: true, userId: true } });
  if (!other) throw HttpError.notFound('Chat');
  return { meId: me.id, other };
}

export async function listMessages(groupId: string, userId: string, withWhom: ChatWith) {
  const { meId, other } = await counterpart(groupId, userId, withWhom);
  const messages = await prisma.santaMessage.findMany({
    where: {
      groupId,
      OR: [
        { fromMemberId: meId, toMemberId: other.id },
        { fromMemberId: other.id, toMemberId: meId },
      ],
    },
    orderBy: { createdAt: 'asc' },
    take: 200,
    select: { id: true, body: true, createdAt: true, fromMemberId: true },
  });
  // Member ids are never exposed — only whether a message is mine.
  return messages.map(({ fromMemberId, ...m }) => ({ ...m, mine: fromMemberId === meId }));
}

export async function sendMessage(groupId: string, userId: string, withWhom: ChatWith, body: string) {
  const { meId, other } = await counterpart(groupId, userId, withWhom);
  const message = await prisma.santaMessage.create({
    data: { groupId, fromMemberId: meId, toMemberId: other.id, body },
    select: { id: true, body: true, createdAt: true },
  });
  // From the receiver's perspective, the thread is the opposite one.
  realtime.toUser(other.userId, 'santa:message', {
    groupId,
    thread: withWhom === 'recipient' ? 'santa' : 'recipient',
    message: { ...message, mine: false },
  });
  return { ...message, mine: true };
}

// ───────────────────────────── helpers ─────────────────────────────

async function groupUserIds(groupId: string) {
  const members = await prisma.santaMember.findMany({ where: { groupId }, select: { userId: true } });
  return members.map((m) => m.userId);
}

/** Tells every member's open tabs to refresh the group (except the actor, optionally). */
function notifyGroup(groupId: string, reason: string, exceptUserId?: string) {
  void groupUserIds(groupId).then((ids) =>
    ids.filter((id) => id !== exceptUserId).forEach((id) => realtime.toUser(id, 'santa:changed', { groupId, reason })),
  );
}
