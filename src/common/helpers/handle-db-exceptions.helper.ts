import { BadRequestException, InternalServerErrorException } from '@nestjs/common';

export const handleDBExceptions = (error: any): never => {
  if (error.code === 11000) {
    const duplicateKey = Object.keys(error.keyValue)[0];
    const duplicateValue = error.keyValue[duplicateKey];
    
    throw new BadRequestException(`Record with ${duplicateKey} '${duplicateValue}' already exists`);
  }

  throw new InternalServerErrorException('Unexpected error, check server logs');
};
