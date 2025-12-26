export type GenericResponse<T> = {
    success: boolean;
    data: T;
    message: string;
};

export type User = {
    _id: string;
    authProvider: string;
    badges: [];
    createdAt: string;
    email: string;
    interests: [];
    isVerified: boolean;
    location: {
        type: "Point";
        coordinates: number[];
    };
    matches: [];
    profilePhotos: [];
    updatedAt: string;
    verificationToken: "";
    verificationTokenExpires: string;
    workoutGoals: [];
    workoutType: [];
};

export type LoginResponse = {
    accessToken: string;
    refreshToken: string;
    user: {
        _id: string;
        authProvider: string;
        badges: [];
        createdAt: string;
        email: string;
        googleId: string;
        interests: [];
        isProfileComplete: boolean;
        isVerified: boolean;
        location: {
            type: "Point";
            coordinates: number[];
        };
        matches: [];
        phoneVerified: boolean;
        profilePhotos: [];
        updatedAt: string;
        workoutGoals: [];
        workoutType: [];
    };
};
