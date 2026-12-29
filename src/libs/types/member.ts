import { MemberType, MemberStatus } from '../enums/member.enum';

export interface MemberInput {
    memberType?: MemberType;
    memberStatus?: MemberStatus
    memberNick: string;
    memberPhone: string;
    memberPassword: string;
    memberAddress?: string;
    memberDesc?: string;
    memberImage?: string;
    memberPoints?: number;
}

export interface Member extends MemberInput {
    _id: import("mongoose").Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
