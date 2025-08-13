export interface User {
    id: string
    userName: string
    email: string
    phoneNumber: string
    bonus: number
    createdAt: Date
    updatedAt: Date
    emailConfirmed: boolean
    roles: Role[];
}

export interface Role {
    id: string;
    name: string;
}