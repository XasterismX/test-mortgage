import { Body, Controller, Header, Headers, HttpException, HttpStatus, Post } from "@nestjs/common";
import { CreateMortgageDto } from "./dto/create-mortgage.dto";
import { MortgageService } from "./mortgage.service";
import { GetMortgageDto } from "./dto/get-mortgage.dto";
import { AuthService } from "../auth/auth.service";
import { UsersService } from "../user/users.service";
import { Api } from "telegram";
import auth = Api.auth;
import { JwtService } from "@nestjs/jwt";


@Controller()
export class MortgageController {
  constructor(private readonly mortgageService: MortgageService,
              private readonly jwtService: JwtService
              ) {}

  @Post("mortgage-profiles")
  async createMortgage(@Headers("Authorization") auth: string,
    @Body() dto: CreateMortgageDto,
  ): Promise<GetMortgageDto> {
    const [bearer, token] = auth.split(" ")
    const user = await this.jwtService.decode(token)
    if (!user) {
      throw new HttpException("User not found", HttpStatus.NOT_FOUND)
    }
    return await this.mortgageService.createMortgage(user.tgId, dto);
  }
}