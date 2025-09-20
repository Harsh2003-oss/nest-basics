import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class createContactDto{
    @IsString()
    @IsNotEmpty()
    name:string;

    @IsEmail()
     @IsNotEmpty()
    email:string;

    @IsString()
    @IsNotEmpty()
    message:string;

    @IsOptional()
    @IsString()
    phone?:string;
}