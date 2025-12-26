import { Schema, model, Document } from "mongoose";

export interface ITrainer extends Document {
    name: string;
    specialization: string[];
    pricing: string;
    images: string[];
    certifications?: string[];
    experience?: string;
    rating?: number;
    location?: string;
}

const TrainerSchema = new Schema<ITrainer>(
    {
        name: { type: String, required: true },
        specialization: [String],
        pricing: String,
        images: [String],
        certifications: [String],
        experience: String,
        rating: Number,
        location: String,
    },
    { timestamps: true }
);

export default model<ITrainer>("Trainer", TrainerSchema);
