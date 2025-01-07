export const commonColumns = ["gp", "w", "l", "gf", "ga", "gd"];

export const footballColumns = ["gp", "w", "d", "l", "gf", "ga", "gd", "pts"];

export const basketballColumns = commonColumns;

export const volleyColumns = commonColumns;

export const tennisColumns = commonColumns;

export const columnsPerType = {
  football: footballColumns,
  basketball: basketballColumns,
  volley: volleyColumns,
  tennis: tennisColumns,
  custom: [],
};

export const nameColumnWidth = 200;
export const statsColumnWidth = 100;
