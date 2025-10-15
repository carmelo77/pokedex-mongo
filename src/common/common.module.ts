import { Module } from '@nestjs/common';
import { ParseMongoIdPipe } from './pipes/parse-mongo-id.pipe';
import { AxiosAdapter } from './adapters/axios.adapter';

@Module({
  providers: [ParseMongoIdPipe, AxiosAdapter],
  exports: [ParseMongoIdPipe, AxiosAdapter]
})
export class CommonModule {}
