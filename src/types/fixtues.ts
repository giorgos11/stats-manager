export type TFixture = {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeGoals: number | null;
  awayGoals: number | null;
  date: Date;
  tableId: string;
  createdAt: Date;
  updatedAt: Date;
};
