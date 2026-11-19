import mongoose, { Schema, Model } from "mongoose";

export type GameType = {
  name: string;
  minNumOfPlayers: number;
  maxNumOfPlayers: number;
  playingTime: number;
  releaseYear: number;
  rating: number;
  weight: number;
  image?: string;
  BGGID?: number;
};

export type GameDoc = mongoose.HydratedDocument<GameType>;

const gameSchema = new Schema<GameType>(
  {
    name: { type: String, required: true },
    minNumOfPlayers: { type: Number, required: true },
    maxNumOfPlayers: { type: Number, required: true },
    playingTime: { type: Number, required: true },
    releaseYear: { type: Number, required: true },
    rating: { type: Number, required: true },
    weight: { type: Number, required: true },
    image: String,
    BGGID: Number,
  },
  { timestamps: true }
);

gameSchema.index(
  { BGGID: 1 },
  { unique: true, partialFilterExpression: { BGGID: { $type: "number" } } }
);

export const Game: Model<GameType> =
  (mongoose.models.Game as Model<GameType>) ||
  mongoose.model<GameType>("Game", gameSchema);

export default Game;