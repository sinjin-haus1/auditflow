import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { ComplianceFramework, ComplianceFrameworkSchema } from './compliance-framework.schema';
import { ComplianceService } from './compliance.service';
import { ComplianceResolver } from './compliance.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ComplianceFramework.name, schema: ComplianceFrameworkSchema },
    ]),
    GraphQLModule.forFeature([]),
  ],
  providers: [ComplianceService, ComplianceResolver],
  exports: [ComplianceService],
})
export class ComplianceModule {}
