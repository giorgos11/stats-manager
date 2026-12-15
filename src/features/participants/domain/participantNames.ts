/** Collect trimmed names from FormData-like entries, skipping empties and dupes. */
export const collectUniqueParticipantNames = ({
  existingNames,
  submittedNames,
}: {
  existingNames: string[];
  submittedNames: string[];
}): string[] => {
  const taken = new Set(
    existingNames.map((name) => name.trim().toLocaleLowerCase()),
  );
  const unique: string[] = [];

  for (const raw of submittedNames) {
    const name = raw.trim();
    if (!name) continue;
    const key = name.toLocaleLowerCase();
    if (taken.has(key)) continue;
    taken.add(key);
    unique.push(name);
  }

  return unique;
};
