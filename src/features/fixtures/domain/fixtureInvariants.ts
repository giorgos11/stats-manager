import { TRoundRobinRounds } from "@/features/fixtures/domain/generateRoundRobinFixtures";

export const isValidFixturePairing = ({
  homeTeamId,
  awayTeamId,
}: {
  homeTeamId: string;
  awayTeamId: string;
}): boolean =>
  Boolean(homeTeamId) && Boolean(awayTeamId) && homeTeamId !== awayTeamId;

export const isValidRoundRobinRounds = (
  rounds: number,
): rounds is TRoundRobinRounds => rounds === 1 || rounds === 2;

export const canAutoGenerateFixtures = ({
  rounds,
  existingFixturesCount,
  participantCount,
}: {
  rounds: number;
  existingFixturesCount: number;
  participantCount: number;
}):
  | { ok: true }
  | { ok: false; reason: "rounds" | "exists" | "participants" } => {
  if (!isValidRoundRobinRounds(rounds)) {
    return { ok: false, reason: "rounds" };
  }
  if (existingFixturesCount > 0) {
    return { ok: false, reason: "exists" };
  }
  if (participantCount < 2) {
    return { ok: false, reason: "participants" };
  }
  return { ok: true };
};
