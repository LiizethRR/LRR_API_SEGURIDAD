import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class AuthDto{
      @IsString()
      @IsNotEmpty()
      @MinLength(3)
      @MaxLength(180)
      username: string;

      
      @IsNotEmpty()
      @MinLength(3)
      @MaxLength(180)
      password: string;


}