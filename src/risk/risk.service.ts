import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RiskAssessment } from './risk-assessment.schema';

@Injectable()
export class RiskService {
  constructor(@InjectModel(RiskAssessment.name) private riskModel: Model<RiskAssessment>) {}

  async create(input: {
    auditId: string;
    riskType: string;
    severity: string;
    probability: number;
    impact: number;
    mitigation: string;
  }): Promise<RiskAssessment> {
    const risk = new this.riskModel({
      ...input,
      status: 'OPEN',
    });
    return risk.save();
  }

  async findByAudit(auditId: string): Promise<RiskAssessment[]> {
    return this.riskModel.find({ auditId });
  }
}
