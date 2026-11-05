import mongoose, { Schema, Model, Types } from "mongoose";

export type PlayLogType = {
  game: Types.ObjectId;
  userId: string;
  playedAt?: Date;
  playedWith?: string[];
  notes?: string;
  score?: number;
};

export type PlayLogDoc = mongoose.HydratedDocument<PlayLogType>;

const playLogSchema = new Schema<PlayLogType>(
  {
    game: { type: Types.ObjectId, required: true },
    userId: { type: String, required: true },
    playedAt: { type: Date, required: false },
    playedWith: { type: [String], required: false },
    notes: { type: String, required: false },
    score: { type: Number, required: false },
  },
  { timestamps: true }
);

export const PlayLog: Model<PlayLogType> =
  (mongoose.models.PlayLog as Model<PlayLogType>) ||
  mongoose.model<PlayLogType>("PlayLog", playLogSchema);

export default PlayLog;