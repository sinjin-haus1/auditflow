import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { AuditService } from './audit.service';
import { Audit } from './audit.schema';

@Resolver(() => Audit)
export class AuditResolver {
  constructor(private readonly auditService: AuditService) {}

  @Mutation(() => Audit)
  async createAudit(
    @Args('companyName') companyName: string,
    @Args('productDescription') productDescription: string,
    @Args('aiFeatures', { type: () => [String] }) aiFeatures: string[],
    @Args('processesPersonalData') processesPersonalData: boolean,
    @Args('dataTypes', { type: () => [String] }) dataTypes: string[],
    @Args('userCount') userCount: string,
  ): Promise<Audit> {
    return this.auditService.createAudit({
      companyName,
      productDescription,
      aiFeatures,
      processesPersonalData,
      dataTypes,
      userCount,
    });
  }

  @Query(() => Audit, { nullable: true })
  async audit(@Args('id', { type: () => ID }) id: string): Promise<Audit | null> {
    return this.auditService.getAudit(id);
  }

  @Query(() => [Audit])
  async audits(): Promise<Audit[]> {
    return this.auditService.listAudits();
  }
}
