import { Client } from "pg";
export declare const pgProviter: {
    proviter: string;
    userFactory: () => Client;
}[];
