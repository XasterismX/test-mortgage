import { Module } from "@nestjs/common";
import { MortgageController } from "./mortgage.controller";
import { AuthModule } from "../auth/auth.module";
import { MortgageService } from "./mortgage.service";
import { UsersModule } from "../user/users.module";
import { JwtModule } from "@nestjs/jwt";


@Module({
  imports: [JwtModule],
  controllers: [MortgageController],
  providers: [MortgageService],
})
export class MortgageModule {}