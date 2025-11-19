import { boolean, char, double, int, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";
import { users } from "../../user/schemas/users";
import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { propertyTypes } from "../types/types";

export const mortgageProfiles = mysqlTable("MortgageProfiles",{
    id: int().primaryKey(),
    userId: char("userId", {length: 255}).references(() => users.tgId).notNull(),
    propertyPrice: int().notNull(),
    propertyType: text().$type<propertyTypes>().notNull(),
    downPaymentAmount: double().notNull(),
    matCapitalAmount: double() || null,
    matCapitalIncluded: boolean().notNull(),
    loanTermYears: int().notNull(),
    interestRate: int().notNull(),
    createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().onUpdateNow().notNull(),
});

export type MortgageProfiles = InferSelectModel<typeof mortgageProfiles>
export type NewMortgageProfiles = InferInsertModel<typeof mortgageProfiles>
