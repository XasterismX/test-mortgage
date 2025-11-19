ALTER TABLE `MortgageCalculation` RENAME COLUMN `mortgageProfiled` TO `mortgageProfileId`;--> statement-breakpoint
ALTER TABLE `MortgageCalculation` DROP FOREIGN KEY `MortgageCalculation_mortgageProfiled_MortgageProfiles_id_fk`;
--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `userId` char(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `propertyPrice` int NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `propertyType` text NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `downPaymentAmount` double NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `matCapitalIncluded` boolean NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `loanTermYears` int NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageProfiles` MODIFY COLUMN `interestRate` int NOT NULL;--> statement-breakpoint
ALTER TABLE `MortgageCalculation` ADD CONSTRAINT `MortgageCalculation_mortgageProfileId_MortgageProfiles_id_fk` FOREIGN KEY (`mortgageProfileId`) REFERENCES `MortgageProfiles`(`id`) ON DELETE no action ON UPDATE no action;