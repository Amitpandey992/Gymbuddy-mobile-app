import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    phone: string;
    password?: string;
    authProvider: "email" | "google" | "apple";
    googleId?: string;
    phoneId?: string;
    isVerified: boolean;
    phoneVerified: boolean;
    verificationToken?: string;
    verificationTokenExpires?: Date | null;
    age?: number;
    gender?: string;
    location: {
        type: "Point";
        coordinates: number[]; // [longitude, latitude]
    };
    bio?: string;
    interests?: string[];
    fitnessLevel: "Beginner" | "Intermediate" | "Advanced";
    workoutGoals: string[];
    workoutType?: string[];
    profilePhotos: string[];
    preferredDistance?: number;
    gymName?: string;
    gymLocation?: string;
    experienceLevel?: string;
    badges?: string[];
    matches: string[];
    isProfileComplete: boolean;
    createdAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: {
            type: String,
        },
        email: {
            type: String,
            unique: false,
            lowercase: true,
        },
        phone: { type: String, unique: false },
        password: {
            type: String,
        },
        authProvider: {
            type: String,
            enum: ["email", "google", "phone"],
            required: true,
        },
        googleId: {
            type: String,
        },
        phoneId: {
            type: String,
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        phoneVerified: { type: Boolean, default: false },
        verificationToken: {
            type: String,
        },
        verificationTokenExpires: {
            type: Date,
        },
        age: Number,
        gender: String,
        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
                default: [0, 0],
            },
        },
        bio: String,
        interests: [String],
        fitnessLevel: {
            type: String,
            enum: ["Beginner", "Intermediate", "Advanced"],
        },
        workoutGoals: [String],
        workoutType: [String],
        profilePhotos: [String],
        preferredDistance: Number,
        gymName: String,
        gymLocation: String,
        experienceLevel: String,
        badges: [String],
        matches: [
            {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        isProfileComplete: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

UserSchema.index({ location: "2dsphere" });

export default model<IUser>("User", UserSchema);
