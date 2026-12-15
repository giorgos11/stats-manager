export type TStat = {
  name: string;
  value: number;
};

export type TStats = {
  id: string;
  stats: TStat[];
  tableId: string;
  participantId: string;
};

export type TColumn = {
  gp: number;
  w: number;
  l: number;
  gf: number;
  ga: number;
  gd: number;
  d?: number;
  pts?: number;
};
