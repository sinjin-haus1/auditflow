import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { RiskAssessment, RiskAssessmentSchema } from './risk-assessment.schema';
import { RiskService } from './risk.service';
import { RiskResolver } from './risk.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RiskAssessment.name, schema: RiskAssessmentSchema }]),
    GraphQLModule.forFeature([]),
  ],
  providers: [RiskService, RiskResolver],
  exports: [RiskService],
})
export class RiskModule {}
