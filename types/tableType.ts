export type TTableType =
  | "football"
  | "basketball"
  | "volley"
  | "tennis"
  | "custom";

export type TParticipantStats =
  | {
      tableId: string;
      stats: [{ name: string; value: string }];
      id: string;
      participantId: string;
    }
  | undefined;
