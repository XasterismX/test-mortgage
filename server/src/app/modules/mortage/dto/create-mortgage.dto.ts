import { propertyTypes } from "../types/types";


export class CreateMortgageDto{
  propertyPrice: number;
  propertyType: propertyTypes;
  downPaymentAmount: number;
  matCapitalAmount: number | null;
  matCapitalIncluded: boolean;
  loanTermYears: number;
  interestRate: number;
}