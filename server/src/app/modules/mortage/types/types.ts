export enum propertyTypes {
  "apartment_in_new_building" = "apartment_in_new_building",
  "apartment_in_secondary_building" = "apartment_in_secondary_building",
  "house" = "house",
  "house_with_land_plot" = "house_with_land_plot",
  "other" = "other",
}
export type MortgagePayment = {
  totalPayment: number;
  repaymentOfMortgageBody: number;
  repaymentOfMortgageInterest: number;
  mortgageBalance: number
}
export type MortgagePaymentSchedule = [{
  year:string | null,
  s:MortgagePayment |null
}];