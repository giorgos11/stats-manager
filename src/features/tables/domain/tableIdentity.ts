type TTableIdentity = {
  type: string;
  name: string;
  season: string;
};

export const isDuplicateTableIdentity = (
  existing: TTableIdentity[],
  candidate: TTableIdentity,
): boolean =>
  existing.some(
    (table) =>
      table.type.toLocaleLowerCase() === candidate.type.toLocaleLowerCase() &&
      table.name.toLocaleLowerCase() === candidate.name.toLocaleLowerCase() &&
      table.season.toLocaleLowerCase() === candidate.season.toLocaleLowerCase(),
  );

export const ownsGroupedTable = (
  ownedTableIds: string[],
  groupedWith: string,
): boolean => {
  if (!groupedWith) return true;
  return ownedTableIds.includes(groupedWith);
};
