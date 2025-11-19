CREATE TABLE `MortgageCalculation` (
	`id` int NOT NULL,
	`userId` char(255),
	`mortgageProfiled` int,
	`monthlyPayment` double,
	`totalPayment` double,
	`totalOverpaymentAmount` double,
	`possibleTaxDeduction` double,
	`savingsDueMotherCapital` double,
	`recommendedIncome` double,
	`paymentSchedule` json,
	CONSTRAINT `MortgageCalculation_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `MortgageProfiles` ADD `createdAt` timestamp DEFAULT (now()) NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` ADD `updatedAt` timestamp DEFAULT (now()) NOT NULL ON UPDATE CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `MortgageCalculation` ADD CONSTRAINT `MortgageCalculation_userId_Users_tgId_fk` FOREIGN KEY (`userId`) REFERENCES `Users`(`tgId`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `MortgageCalculation` ADD CONSTRAINT `MortgageCalculation_mortgageProfiled_MortgageProfiles_id_fk` FOREIGN KEY (`mortgageProfiled`) REFERENCES `MortgageProfiles`(`id`) ON DELETE no action ON UPDATE no action;