import { IsOptional, IsPositive, Min, IsObject } from "class-validator";
import { Type } from "class-transformer";

export class PaginationDTO {
    
    @IsOptional()
    @IsPositive()
    @Min(1)
    limit?: number;

    @IsOptional()
    @Min(0)
    offset?: number;

    @IsOptional()
    @IsObject()
    @Type(() => Object)
    sort?: Record<string, 'asc' | 'desc'>;
}