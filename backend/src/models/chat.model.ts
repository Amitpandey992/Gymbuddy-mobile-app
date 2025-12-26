import { Schema, model, Document, Types } from "mongoose";

export interface IChat extends Document {
    matchId: Types.ObjectId | string;
    messages: {
        sender: Types.ObjectId | string;
        text?: string;
        media?: string;
        createdAt: Date;
    }[];
}

const ChatSchema = new Schema<IChat>(
    {
        matchId: { type: Schema.Types.ObjectId, ref: "Match", required: true },
        messages: [
            {
                sender: {
                    type: Schema.Types.ObjectId,
                    ref: "User",
                    required: true,
                },
                text: String,
                media: String,
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

export default model<IChat>("Chat", ChatSchema);
