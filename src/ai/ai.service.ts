import { Injectable } from '@nestjs/common';
import { GapItem } from '../audit/audit.schema';

@Injectable()
export class AiService {
  async generateExecutiveSummary(
    productDescription: string,
    aiFeatures: string[],
    gaps: GapItem[],
    overallScore: number,
  ): Promise<string> {
    const criticalGaps = gaps.filter((g) => g.severity === 'CRITICAL' || g.severity === 'HIGH').length;
    const mediumGaps = gaps.filter((g) => g.severity === 'MEDIUM').length;

    const summaries = [
      `${productDescription} scored ${overallScore}/100 on EU AI Act and GDPR compliance. ` +
        `Identified ${criticalGaps} critical/high severity gaps requiring immediate attention. ` +
        `${mediumGaps > 0 ? `${mediumGaps} medium-severity gaps should be addressed within 90 days. ` : ''}` +
        'Recommend prioritizing gaps related to high-risk AI classification and automated decision-making. ' +
        'Consider engaging legal counsel for EU AI Act implications.',
    ];

    return summaries[0];
  }
}
