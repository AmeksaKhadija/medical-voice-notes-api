export interface Patient {
    id: number;
    name: string;
    email: string;
    dateOfBirth: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface VoiceNote {
    id: number;
    patientId: number;
    note: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}