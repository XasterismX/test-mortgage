import { Inject, Injectable } from "@nestjs/common";
import { Database } from "../../../database/schema";
import { CreateMortgageDto } from "./dto/create-mortgage.dto";
import { GetMortgageDto } from "./dto/get-mortgage.dto";
import { mortgageProfiles } from "./schemas/mortgage-profiles";
import { eq } from "drizzle-orm";
import { Helper } from "../../classes/helper";
import { mortgageCalculations } from "./schemas/mortgage-calculation";
import { MortgagePaymentSchedule } from "./types/types";
import * as console from "node:console";

@Injectable()
export class MortgageService {
  constructor(@Inject("DATABASE") private readonly db: Database) {}

  async createMortgage(
    userId: string,
    dto: CreateMortgageDto,
  ): Promise<any> {
    let [mortgageProfile] = await this.db
      .select()
      .from(mortgageProfiles)
      .where(eq(mortgageProfiles.userId, userId));
    if (mortgageProfile == null) {
      const newProfile: typeof mortgageProfiles.$inferInsert = {
        id: Helper.getRandomId(),
        userId,
        propertyPrice: dto.propertyPrice,
        propertyType: dto.propertyType,
        downPaymentAmount: dto.downPaymentAmount,
        matCapitalAmount: dto.matCapitalAmount,
        matCapitalIncluded: dto.matCapitalIncluded,
        loanTermYears: dto.loanTermYears,
        interestRate: dto.interestRate,
      };
      await this.db.insert(mortgageProfiles).values(newProfile);
      [mortgageProfile] = await this.db
        .select()
        .from(mortgageProfiles)
        .where(eq(mortgageProfiles.userId, userId));
    }
    const monthlyPayment =
      mortgageProfile.propertyPrice *
      ((((mortgageProfile.interestRate / 12 / 100) *
        (1 + mortgageProfile.interestRate / 12 / 100)) ^
        (mortgageProfile.loanTermYears * 12)) /
        ((1 + mortgageProfile.interestRate / 12 / 100) ^
          (mortgageProfile.loanTermYears * 12 - 1)));
    console.log(monthlyPayment)
    let creditPrice;
    if (
      mortgageProfile.matCapitalIncluded &&
      mortgageProfile.matCapitalAmount
    ) {
      creditPrice =
        mortgageProfile.propertyPrice -
        mortgageProfile.downPaymentAmount -
        mortgageProfile.matCapitalAmount;
    } else {
      creditPrice =
        mortgageProfile.propertyPrice - mortgageProfile.downPaymentAmount;
    }
    const totalPayment = monthlyPayment * (mortgageProfile.loanTermYears * 12);
    const totalOverpaymentAmount = totalPayment - creditPrice;
    let possibleTaxDeduction;
    if (mortgageProfile.propertyPrice < 2000000) {
      possibleTaxDeduction = mortgageProfile.propertyPrice * 0.13;
    } else {
      possibleTaxDeduction = 2000000 * 0.13;
    }
    if (totalOverpaymentAmount < 3000000) {
      possibleTaxDeduction += totalOverpaymentAmount * 0.13;
    } else {
      possibleTaxDeduction += 3000000 * 0.13;
    }
    let paymentSchedule: MortgagePaymentSchedule = [{year: null, s: null}];
    let currentYear = new Date().getFullYear();
    let i = 0;

    for (let debt = totalPayment; debt > 0; debt = debt - monthlyPayment) {
      let year = currentYear + i;
      paymentSchedule.push({
        year: year.toString(),
          s: {
          mortgageBalance: debt,
          totalPayment:
            monthlyPayment - (mortgageProfile.loanTermYears * 12) / 100,
          repaymentOfMortgageBody:
            Math.abs(debt - monthlyPayment - (mortgageProfile.loanTermYears * 12) / 100),
          repaymentOfMortgageInterest:
            debt * ((mortgageProfile.loanTermYears * 12) / 100),
        },
      })
      i++;
    }

    const newCalc: typeof mortgageCalculations.$inferInsert = {
      id: Helper.getRandomId(),
      userid: userId,
      mortgageProfileId: mortgageProfile.id,
      monthlyPayment,
      totalPayment,
      totalOverpaymentAmount,
      possibleTaxDeduction,
      paymentSchedule,
    };

    await this.db.insert(mortgageCalculations).values(newCalc);
    return new Promise((resolve, reject) => {
      return resolve(newCalc);
    });
  }
}
