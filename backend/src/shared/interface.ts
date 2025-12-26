export interface ApiErrorObject {
    statusCode: number;
    message: string;
    details?: any;
}

export interface JwtPayload {
    userId: string;
}
