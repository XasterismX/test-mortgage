import { char, double, int, json, mysqlTable, text } from "drizzle-orm/mysql-core";
import { users } from "../../user/schemas/users";
import { mortgageProfiles } from "./mortgage-profiles";
import { MortgagePaymentSchedule } from "../types/types";



export const mortgageCalculations = mysqlTable("MortgageCalculation",{

  id: int().primaryKey(),
  userid: char("userId", {length: 255}).references(() => users.tgId),
  mortgageProfileId: int().references(() => mortgageProfiles.id),
  monthlyPayment: double(),
  totalPayment: double(),
  totalOverpaymentAmount: double(),
  possibleTaxDeduction: double(),
  savingsDueMotherCapital: double(),
  recommendedIncome: double(),
  paymentSchedule: json().$type<MortgagePaymentSchedule>()


})