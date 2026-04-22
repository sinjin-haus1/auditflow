import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class GapItem {
  @Field()
  requirementId: string;

  @Field()
  article: string;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field()
  currentStatus: string;

  @Field()
  severity: string;

  @Field({ nullable: true })
  recommendation?: string;
}

@ObjectType()
export class AuditReport {
  @Field(() => ID)
  id: string;

  @Field()
  projectId: string;

  @Field()
  euAiActScore: number;

  @Field()
  gdprScore: number;

  @Field()
  overallScore: number;

  @Field(() => [GapItem])
  gaps: GapItem[];

  @Field()
  riskLevel: string;

  @Field({ nullable: true })
  executiveSummary?: string;

  @Field({ nullable: true })
  nextSteps?: string;

  @Field()
  generatedAt: Date;
}

@ObjectType()
@Schema({ timestamps: true })
export class Audit extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  projectId: string;

  @Field()
  @Prop({ required: true })
  companyName: string;

  @Field()
  @Prop({ required: true })
  productDescription: string;

  @Field(() => [String])
  @Prop({ type: [String] })
  aiFeatures: string[];

  @Field()
  @Prop()
  processesPersonalData: boolean;

  @Field(() => [String])
  @Prop({ type: [String] })
  dataTypes: string[];

  @Field()
  @Prop()
  userCount: string;

  @Field(() => AuditReport)
  @Prop({ type: Object })
  report: AuditReport;

  @Field()
  @Prop({ default: 'PENDING' })
  status: string;

  @Field()
  createdAt: Date;
}

export const AuditSchema = SchemaFactory.createForClass(Audit);
