import { MortgagePaymentSchedule } from "../types/types";

export class GetMortgageDto{

  monthlyPayment: number
  totalPayment: number
  totalOverpaymentAmount: number
  possibleTaxDeduction: number
  savingsDueMotherCapital: number
  recommendedIncome: number
  mortgagePaymentSchedule: MortgagePaymentSchedule

}