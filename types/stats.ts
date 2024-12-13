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
