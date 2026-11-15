import mongoose, { Schema, Model, Types } from "mongoose";

export type PlayLogType = {
  _id?: string,
  game: string;
  userId: string;
  playedAt: string;
  playedWith?: string[];
  notes?: string;
  score?: string;
  imageURL?: string;
};

export type PlayLogDoc = mongoose.HydratedDocument<PlayLogType>;

const playLogSchema = new Schema<PlayLogType>(
  {
    game: { type: String, required: true },
    userId: { type: String, required: true },
    playedAt: { type: String, required: true },
    playedWith: { type: [String], required: false },
    notes: { type: String, required: false },
    score: { type: String, required: false },
    imageURL: { type: String, required: false}
  },
  { timestamps: true }
);

export const PlayLog: Model<PlayLogType> =
  (mongoose.models.PlayLog as Model<PlayLogType>) ||
  mongoose.model<PlayLogType>("PlayLog", playLogSchema);

export default PlayLog;