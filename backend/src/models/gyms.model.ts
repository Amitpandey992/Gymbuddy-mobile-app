import { Schema, model, Document } from "mongoose";

export interface IGym extends Document {
    name: string;
    address: string;
    services: string[];
    membershipPlans: string[];
    images: string[];
    rating?: number;
    contact?: string;
}

const GymSchema = new Schema<IGym>(
    {
        name: { type: String, required: true },
        address: { type: String, required: true },
        services: [String],
        membershipPlans: [String],
        images: [String],
        rating: Number,
        contact: String,
    },
    { timestamps: true }
);

export default model<IGym>("Gym", GymSchema);
