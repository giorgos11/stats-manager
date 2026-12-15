type TGroupedTableRef = {
  id: string;
  groupedWith: string | null | undefined;
};

/** Parent id if this row is a child; otherwise the table's own id. */
export const getGroupRootId = (table: TGroupedTableRef): string =>
  table.groupedWith || table.id;
