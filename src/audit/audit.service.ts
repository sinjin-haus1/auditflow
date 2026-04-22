import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Audit, GapItem } from './audit.schema';
import { ComplianceService } from '../compliance/compliance.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class AuditService {
  constructor(
    @InjectModel(Audit.name) private auditModel: Model<Audit>,
    private complianceService: ComplianceService,
    private aiService: AiService,
  ) {}

  async createAudit(input: {
    companyName: string;
    productDescription: string;
    aiFeatures: string[];
    processesPersonalData: boolean;
    dataTypes: string[];
    userCount: string;
  }): Promise<Audit> {
    const audit = new this.auditModel({
      ...input,
      status: 'PROCESSING',
    });
    await audit.save();

    // Generate report asynchronously
    this.generateReport(audit._id.toString(), input).catch(console.error);

    return audit;
  }

  async generateReport(
    auditId: string,
    input: {
      companyName: string;
      productDescription: string;
      aiFeatures: string[];
      processesPersonalData: boolean;
      dataTypes: string[];
      userCount: string;
    },
  ): Promise<void> {
    const frameworks = await this.complianceService.getAllFrameworks();
    const euAiAct = frameworks.find((f) => f.code === 'EU_AI_ACT');
    const gdpr = frameworks.find((f) => f.code === 'GDPR');

    const gaps: GapItem[] = [];
    let euAiActScore = 100;
    let gdprScore = 100;

    // EU AI Act gap analysis
    if (euAiAct) {
      for (const req of euAiAct.requirements || []) {
        let covered = false;
        let status = 'NOT_ASSESSED';
        let severity = 'MEDIUM';

        // Check prohibited practices
        if (req.article === 'Art. 5') {
          const hasSubliminal =
            input.aiFeatures.some((f) =>
              /subliminal|manipulative|exploit|vulnerability|social scoring/i.test(f),
            ) || false;
          covered = !hasSubliminal;
          status = covered ? 'COMPLIANT' : 'NON_COMPLIANT';
          severity = 'CRITICAL';
        }

        // Check high-risk classification
        if (req.article === 'Art. 6') {
          const highRiskFeatures = [
            'biometric',
            'facial recognition',
            'voice recognition',
            'surveillance',
            'hiring',
            'credit',
            'healthcare',
            'education',
            'employment',
          ];
          const isHighRisk = input.aiFeatures.some((f) =>
            highRiskFeatures.some((hr) => f.toLowerCase().includes(hr)),
          );
          if (isHighRisk) {
            covered = false;
            status = 'GAP_IDENTIFIED';
            severity = 'HIGH';
            euAiActScore -= 20;
          } else {
            covered = true;
            status = 'NOT_APPLICABLE';
          }
        }

        // Check data governance
        if (req.article === 'Art. 10-11') {
          const hasDataGovernance =
            input.processesPersonalData &&
            input.dataTypes.length > 0 &&
            input.dataTypes.every((d) => !/social|financial|health/i.test(d));
          covered = hasDataGovernance;
          status = covered ? 'PARTIAL' : 'GAP_IDENTIFIED';
          severity = hasDataGovernance ? 'LOW' : 'MEDIUM';
          if (!covered) euAiActScore -= 15;
          else euAiActScore -= 5;
        }

        // Check transparency
        if (req.article === 'Art. 12-14') {
          const hasLogging = input.aiFeatures.some(
            (f) => /log|audit|explain|interpret/i.test(f),
          );
          covered = hasLogging;
          status = covered ? 'COMPLIANT' : 'GAP_IDENTIFIED';
          severity = 'MEDIUM';
          if (!covered) euAiActScore -= 10;
          else euAiActScore -= 3;
        }

        // Check AI content disclosure
        if (req.article === 'Art. 50') {
          const hasGenContent =
            input.aiFeatures.some(
              (f) => /image|video|audio|text|content|avatar|deepfake/i.test(f),
            ) || false;
          if (hasGenContent) {
            covered = false;
            status = 'GAP_IDENTIFIED';
            severity = 'MEDIUM';
            euAiActScore -= 10;
          } else {
            covered = true;
            status = 'NOT_APPLICABLE';
          }
        }

        // Check GPAI rules
        if (req.article === 'Art. 53-54') {
          const isGPAI =
            input.aiFeatures.some(
              (f) => /gpt|llm|api|model|openai|anthropic|google/i.test(f),
            ) && parseInt(input.userCount.replace(/[^0-9]/g, '')) > 10000;
          if (isGPAI) {
            covered = false;
            status = 'GAP_IDENTIFIED';
            severity = 'LOW';
            euAiActScore -= 5;
          } else {
            covered = true;
            status = 'NOT_APPLICABLE';
          }
        }

        if (status === 'GAP_IDENTIFIED' || status === 'PARTIAL' || status === 'NON_COMPLIANT') {
          gaps.push({
            requirementId: req.id,
            article: req.article,
            title: req.title,
            description: req.description,
            currentStatus: status,
            severity,
            recommendation: this.getRecommendation(req.title, status),
          });
        }
      }
    }

    // GDPR gap analysis
    if (gdpr) {
      for (const article of gdpr.gdprArticles || []) {
        let status = 'NOT_ASSESSED';
        let severity = 'LOW';

        if (!input.processesPersonalData) {
          gaps.push({
            requirementId: article.id,
            article: article.article,
            title: article.title,
            description: article.description,
            currentStatus: 'NOT_APPLICABLE',
            severity: 'LOW',
            recommendation: undefined,
          });
          continue;
        }

        switch (article.article) {
          case 'Art. 5':
            if (input.dataTypes.length > 5) {
              status = 'GAP_IDENTIFIED';
              severity = 'MEDIUM';
              gdprScore -= 15;
            } else {
              status = 'COMPLIANT';
            }
            break;
          case 'Art. 6':
            status = 'GAP_IDENTIFIED';
            severity = 'HIGH';
            gdprScore -= 20;
            break;
          case 'Art. 12-14':
            status = 'GAP_IDENTIFIED';
            severity = 'MEDIUM';
            gdprScore -= 15;
            break;
          case 'Art. 15-17':
            status = 'GAP_IDENTIFIED';
            severity = 'MEDIUM';
            gdprScore -= 10;
            break;
          case 'Art. 22':
            if (
              input.aiFeatures.some(
                (f) => /decide|approve|reject|score|rank|filter|automat/i.test(f),
              )
            ) {
              status = 'GAP_IDENTIFIED';
              severity = 'HIGH';
              gdprScore -= 20;
            } else {
              status = 'NOT_APPLICABLE';
            }
            break;
          case 'Art. 25':
            status = 'PARTIAL';
            severity = 'LOW';
            gdprScore -= 5;
            break;
          case 'Art. 32':
            status = 'GAP_IDENTIFIED';
            severity = 'HIGH';
            gdprScore -= 15;
            break;
          case 'Art. 35':
            if (input.processesPersonalData && parseInt(input.userCount.replace(/[^0-9]/g, '')) > 5000) {
              status = 'GAP_IDENTIFIED';
              severity = 'HIGH';
              gdprScore -= 15;
            } else {
              status = 'NOT_APPLICABLE';
            }
            break;
        }

        if (status === 'GAP_IDENTIFIED' || status === 'PARTIAL' || status === 'NON_COMPLIANT') {
          gaps.push({
            requirementId: article.id,
            article: article.article,
            title: article.title,
            description: article.description,
            currentStatus: status,
            severity,
            recommendation: this.getRecommendation(article.title, status),
          });
        }
      }
    }

    euAiActScore = Math.max(0, euAiActScore);
    gdprScore = Math.max(0, gdprScore);
    const overallScore = Math.round((euAiActScore + gdprScore) / 2);

    let riskLevel = 'MINIMAL';
    if (overallScore < 40) riskLevel = 'UNACCEPTABLE';
    else if (overallScore < 60) riskLevel = 'HIGH';
    else if (overallScore < 75) riskLevel = 'LIMITED';
    else if (overallScore < 90) riskLevel = 'MINIMAL';

    const aiSummary = await this.aiService.generateExecutiveSummary(
      input.productDescription,
      input.aiFeatures,
      gaps,
      overallScore,
    );

    await this.auditModel.findByIdAndUpdate(auditId, {
      status: 'COMPLETED',
      report: {
        projectId: auditId,
        euAiActScore,
        gdprScore,
        overallScore,
        gaps,
        riskLevel,
        executiveSummary: aiSummary,
        nextSteps: this.getNextSteps(gaps, riskLevel),
        generatedAt: new Date(),
      },
    });
  }

  private getRecommendation(title: string, status: string): string {
    const recs: Record<string, string> = {
      'High-Risk Classification':
        'Conduct thorough impact assessment. Implement human oversight for high-risk decisions.',
      'Data Governance':
        'Create data inventory, document processing purposes, implement bias testing protocols.',
      'Transparency & Accuracy':
        'Add logging, explainability features, and accuracy monitoring to your AI system.',
      'AI-Generated Content Disclosure':
        'Implement C2PA watermarking or clear AI-content disclosure mechanisms in your UI.',
      'Lawful Basis':
        'Document your legal basis for each data processing activity. Consider consent management platform.',
      'Automated Decision-Making':
        'Implement human-in-the-loop option for consequential decisions. Document override processes.',
      'Data Protection Impact Assessment':
        'Conduct DPIA before launching. Document risk mitigation measures.',
      'Security & Breach Notification':
        'Implement encryption, access controls, and 72-hour breach notification process.',
    };
    return recs[title] || 'Review this requirement with your legal counsel.';
  }

  private getNextSteps(gaps: GapItem[], riskLevel: string): string {
    const criticalGaps = gaps.filter((g) => g.severity === 'CRITICAL' || g.severity === 'HIGH');
    if (criticalGaps.length === 0) {
      return 'Your compliance posture is strong. Address remaining gaps within 90 days.';
    }
    return `Prioritize ${criticalGaps.length} critical/high gaps within 30 days. Engage legal counsel for unacceptable risks.`;
  }

  async getAudit(id: string): Promise<Audit | null> {
    return this.auditModel.findById(id);
  }

  async listAudits(): Promise<Audit[]> {
    return this.auditModel.find().sort({ createdAt: -1 }).limit(50);
  }
}
