import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ComplianceFramework, RiskLevel } from './compliance-framework.schema';

@Injectable()
export class ComplianceService {
  constructor(
    @InjectModel(ComplianceFramework.name)
    private frameworkModel: Model<ComplianceFramework>,
  ) {}

  async seedFrameworks(): Promise<void> {
    const existing = await this.frameworkModel.countDocuments();
    if (existing > 0) return;

    const euAiActFramework = await this.frameworkModel.create({
      code: 'EU_AI_ACT',
      name: 'EU AI Act',
      description: 'EU Artificial Intelligence Act - enforced from Q2 2026',
      requirements: [
        {
          id: 'euaa-1',
          article: 'Art. 5',
          title: 'Prohibited Practices',
          description: 'AI systems using subliminal/manipulative techniques, exploiting vulnerabilities, social scoring, real-time biometric ID in public spaces',
          riskLevel: RiskLevel.UNACCEPTABLE,
          requiresHumanReview: true,
          requiresDocumentation: true,
          penalty: '€30M or 6% global turnover',
        },
        {
          id: 'euaa-2',
          article: 'Art. 6',
          title: 'High-Risk Classification',
          description: 'AI systems in biometrics, critical infrastructure, education, employment, essential services, law enforcement, migration, justice, democracy',
          riskLevel: RiskLevel.HIGH,
          requiresHumanReview: true,
          requiresDocumentation: true,
          penalty: '€20M or 4% global turnover',
        },
        {
          id: 'euaa-3',
          article: 'Art. 10-11',
          title: 'Data Governance',
          description: 'High-risk AI must use representative, bias-tested datasets. Technical documentation required for all high-risk systems',
          riskLevel: RiskLevel.HIGH,
          requiresHumanReview: true,
          requiresDocumentation: true,
          penalty: '€15M or 3% global turnover',
        },
        {
          id: 'euaa-4',
          article: 'Art. 12-14',
          title: 'Transparency & Accuracy',
          description: 'Systems must be loggable, transparent about AI nature, accuracy/robustness requirements, human oversight mechanisms',
          riskLevel: RiskLevel.LIMITED,
          requiresHumanReview: false,
          requiresDocumentation: true,
          penalty: '€10M or 2% global turnover',
        },
        {
          id: 'euaa-5',
          article: 'Art. 50',
          title: 'AI-Generated Content Disclosure',
          description: 'Must disclose AI-generated/modified content, especially deepfakes, via AI-detectionwatermarks (C2PA protocol)',
          riskLevel: RiskLevel.LIMITED,
          requiresHumanReview: false,
          requiresDocumentation: true,
          penalty: '€5M or 1% global turnover',
        },
        {
          id: 'euaa-6',
          article: 'Art. 53-54',
          title: 'General-Purpose AI Rules',
          description: 'GPAI model providers must disclose training data, methodology, copyright compliance, produce model cards',
          riskLevel: RiskLevel.MINIMAL,
          requiresHumanReview: false,
          requiresDocumentation: true,
          penalty: 'Variable',
        },
      ],
      gdprArticles: [],
      active: true,
    });

    const gdprFramework = await this.frameworkModel.create({
      code: 'GDPR',
      name: 'GDPR',
      description: 'General Data Protection Regulation - articles most relevant to AI systems',
      requirements: [],
      gdprArticles: [
        {
          id: 'gdpr-1',
          article: 'Art. 5',
          title: 'Data Minimization',
          description: 'Collect only data necessary for stated purpose. No excess data collection',
          requiresDataInventory: true,
          requiresConsentMechanism: false,
        },
        {
          id: 'gdpr-2',
          article: 'Art. 6',
          title: 'Lawful Basis',
          description: 'Must have valid legal basis: consent, contract, legitimate interest, legal obligation',
          requiresDataInventory: true,
          requiresConsentMechanism: true,
        },
        {
          id: 'gdpr-3',
          article: 'Art. 12-14',
          title: 'Transparency & Privacy Notice',
          description: 'Clear disclosure of data processing, purposes, retention, third-party sharing',
          requiresDataInventory: true,
          requiresConsentMechanism: false,
        },
        {
          id: 'gdpr-4',
          article: 'Art. 15-17',
          title: 'Data Subject Rights',
          description: 'Right to access, rectification, erasure, portability - must have process to handle',
          requiresDataInventory: true,
          requiresConsentMechanism: true,
        },
        {
          id: 'gdpr-5',
          article: 'Art. 22',
          title: 'Automated Decision-Making',
          description: 'Individuals right to not be subject to solely automated decisions with legal effects. Requires human intervention option',
          requiresDataInventory: true,
          requiresConsentMechanism: true,
        },
        {
          id: 'gdpr-6',
          article: 'Art. 25',
          title: 'Privacy by Design',
          description: 'Data protection built into system design from the start, not afterthought',
          requiresDataInventory: true,
          requiresConsentMechanism: false,
        },
        {
          id: 'gdpr-7',
          article: 'Art. 32',
          title: 'Security & Breach Notification',
          description: 'Appropriate security measures, breach notification within 72 hours',
          requiresDataInventory: true,
          requiresConsentMechanism: false,
        },
        {
          id: 'gdpr-8',
          article: 'Art. 35',
          title: 'Data Protection Impact Assessment',
          description: 'Mandatory DPIA for high-risk processing. Must document before processing begins',
          requiresDataInventory: true,
          requiresConsentMechanism: false,
        },
      ],
      active: true,
    });

    await euAiActFramework.save();
    await gdprFramework.save();
  }

  async getFramework(code: string): Promise<ComplianceFramework | null> {
    return this.frameworkModel.findOne({ code, active: true });
  }

  async getAllFrameworks(): Promise<ComplianceFramework[]> {
    return this.frameworkModel.find({ active: true });
  }
}
