import { Resolver, Query } from '@nestjs/graphql';
import { ComplianceService } from './compliance.service';

@Resolver()
export class ComplianceResolver {
  constructor(private readonly complianceService: ComplianceService) {}

  @Query(() => String)
  async seedFrameworks(): Promise<string> {
    await this.complianceService.seedFrameworks();
    return 'Frameworks seeded';
  }
}
