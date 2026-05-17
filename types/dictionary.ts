export interface IRootDictionary {
  siteName: string;
  supportedTypes: ISupportedTypes;
  tablesInfo: ITablesInfo;
  meta: IMeta;
  header: IHeader;
  create: ICreate;
  submit: string;
  errorMessages: IErrorMessages;
  add: string;
  viewDetails: string;
  edit: string;
  delete: string;
  cancel: string;
  username: string;
  skip: string;
  participants: IParticipants;
  stats: IStats;
  tables: ITables;
  fixtures: IFixtures;
  results: IResults;
  actions: IActions;
  usernamePage: IUsernamePage;
}

export interface ISupportedTypes {
  football: string;
  basketball: string;
  volley: string;
  tennis: string;
  custom: string;
}

export interface ITablesInfo {
  infoTexts: IInfoTexts;
  createNew: string;
  createCustom: string;
}

export interface IInfoTexts {
  fixedTables: IFixedTables;
  customTables: ICustomTables;
}

export interface IFixedTables {
  label: string;
  card: string;
}

export interface ICustomTables {
  label: string;
  card: string;
}

export interface IMeta {
  title: string;
  description: string;
}

export interface IHeader {
  signIn: string;
  userButton: IUserButton;
}

export interface IUserButton {
  profile: string;
  signOut: string;
}

export interface ICreate {
  label: string;
  new: INew;
}

export interface INew {
  type: string;
  name: string;
  season: string;
  groupTable: string;
  groupTableInfo: string;
  seasonInfo: string;
}

export interface IErrorMessages {
  somethingWentWrong: string;
  return: string;
  tryAgain: string;
  duplicateTable: string;
  wrongFixture: string;
  noNameColumn: string;
  returnToHomepage: string;
  noTable: string;
  notCustom: string;
  noParticipants: string;
  noFixtures: string;
  noResults: string;
  noStats: string;
  userNotFound: string;
  noUser: string;
  notAdmin: string;
  unavailableUsername: string;
  invalidUsername: string;
}

export interface IParticipants {
  title: string;
  label: string;
  add: string;
  placeholder: string;
  yourRoster: string;
}

export interface IStats {
  title: string;
  label: string;
  add: string;
}

export interface ITables {
  columns: IColumns;
}

export interface IColumns {
  football: IFootball;
  basketball: IBasketball;
  volley: IVolley;
  tennis: ITennis;
}

export interface IFootball {
  gp: string;
  w: string;
  d: string;
  l: string;
  gf: string;
  ga: string;
  gd: string;
  pts: string;
}

export interface IBasketball {
  gp: string;
  w: string;
  l: string;
  gf: string;
  ga: string;
  gd: string;
}

export interface IVolley {
  gp: string;
  w: string;
  l: string;
  gf: string;
  ga: string;
  gd: string;
}

export interface ITennis {
  gp: string;
  w: string;
  l: string;
  gf: string;
  ga: string;
  gd: string;
}

export interface ITournamentFormatLabels {
  title: string;
  description: string;
}

export interface IFixtures {
  create: string;
  selectTeam: string;
  homeTeam: string;
  awayTeam: string;
  label: string;
  createdSuccessfully: string;
  generateFromFormat: string;
  addManually: string;
  previewFixtures: string;
  tournamentFormats: {
    roundRobin: ITournamentFormatLabels;
    twoRounds: ITournamentFormatLabels;
    singleElim: ITournamentFormatLabels;
    doubleElim: ITournamentFormatLabels;
  };
}

export interface IResults {
  add: string;
  view: string;
  addedSuccessfully: string;
}

export interface IActions {
  participants: string;
  fixtures: string;
  results: string;
  customStats: string;
  deleteTable: string;
}

export interface IUsernamePage {
  title: string;
  body: string;
  rules: string;
  existing: IExisting;
}

export interface IExisting {
  title: string;
  rules: string;
}
