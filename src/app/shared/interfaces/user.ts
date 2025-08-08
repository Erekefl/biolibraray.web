export interface User {
    id: string
    userName: string
    email: string
    phoneNumber: string
    bonus: number
    problemCount: number
    answerCount: number
    topicCount: number
    createdAt: Date
    updatedAt: Date
    emailConfirmed: boolean
}