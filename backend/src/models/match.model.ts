import { Schema, model, Document, Types } from "mongoose";

export interface IMatch extends Document {
    user1: Types.ObjectId | string;
    user2: Types.ObjectId | string;
    status: "pending" | "matched" | "blocked";
}

const MatchSchema = new Schema<IMatch>(
    {
        user1: { type: Schema.Types.ObjectId, ref: "User", required: true },
        user2: { type: Schema.Types.ObjectId, ref: "User", required: true },
        status: {
            type: String,
            enum: ["pending", "matched", "blocked"],
            default: "pending",
        },
    },
    { timestamps: true }
);

export default model<IMatch>("Match", MatchSchema);
