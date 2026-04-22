import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { RiskService } from './risk.service';
import { RiskAssessment } from './risk-assessment.schema';

@Resolver(() => RiskAssessment)
export class RiskResolver {
  constructor(private readonly riskService: RiskService) {}

  @Mutation(() => RiskAssessment)
  async createRiskAssessment(
    @Args('auditId') auditId: string,
    @Args('riskType') riskType: string,
    @Args('severity') severity: string,
    @Args('probability', { type: () => Number }) probability: number,
    @Args('impact', { type: () => Number }) impact: number,
    @Args('mitigation') mitigation: string,
  ): Promise<RiskAssessment> {
    return this.riskService.create({ auditId, riskType, severity, probability, impact, mitigation });
  }

  @Query(() => [RiskAssessment])
  async riskAssessments(@Args('auditId') auditId: string): Promise<RiskAssessment[]> {
    return this.riskService.findByAudit(auditId);
  }
}
