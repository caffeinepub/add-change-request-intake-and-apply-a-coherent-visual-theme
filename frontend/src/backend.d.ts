import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ChangeRequest {
    id: bigint;
    status: Variant_pending_complete_inProgress;
    description: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_pending_complete_inProgress {
    pending = "pending",
    complete = "complete",
    inProgress = "inProgress"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllChangeRequests(): Promise<Array<ChangeRequest>>;
    getCallerUserRole(): Promise<UserRole>;
    getChangeRequestsByStatus(status: Variant_pending_complete_inProgress): Promise<Array<ChangeRequest>>;
    isCallerAdmin(): Promise<boolean>;
    submitChangeRequest(description: string): Promise<bigint>;
    updateChangeRequestStatus(id: bigint, newStatus: Variant_pending_complete_inProgress): Promise<void>;
}
