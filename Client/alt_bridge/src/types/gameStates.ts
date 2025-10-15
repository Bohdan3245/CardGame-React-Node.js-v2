export interface Card {
  suit: string;
  value: string;
  points: number;
}

export interface CardCount {
  name: string;
  cardCount: number;
}

export interface PlayersData {
  name: string;
  hand: Card[];
  points: number;
  howManyPointsAdd: string;
  countOfGameLose: number;
  readyStatus: boolean;
}
