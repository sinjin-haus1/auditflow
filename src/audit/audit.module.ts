import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { Audit, AuditSchema } from './audit.schema';
import { AuditService } from './audit.service';
import { AuditResolver } from './audit.resolver';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Audit.name, schema: AuditSchema }]),
    GraphQLModule.forFeature([]),
    AiModule,
  ],
  providers: [AuditService, AuditResolver],
  exports: [AuditService],
})
export class AuditModule {}
