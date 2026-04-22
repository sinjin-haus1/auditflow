import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Enum } from '@nestjs/graphql';

export enum RiskLevel {
  UNACCEPTABLE = 'UNACCEPTABLE',
  HIGH = 'HIGH',
  LIMITED = 'LIMITED',
  MINIMAL = 'MINIMAL',
  EXEMPT = 'EXEMPT',
}

@ObjectType()
export class ComplianceRequirement {
  @Field(() => ID)
  id: string;

  @Field()
  article: string;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field(() => RiskLevel)
  riskLevel: RiskLevel;

  @Field()
  requiresHumanReview: boolean;

  @Field()
  requiresDocumentation: boolean;

  @Field({ nullable: true })
  penalty?: string;
}

@ObjectType()
export class GdprArticle {
  @Field(() => ID)
  id: string;

  @Field()
  article: string;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field()
  requiresDataInventory: boolean;

  @Field()
  requiresConsentMechanism: boolean;
}

@ObjectType()
@Schema({ timestamps: true })
export class ComplianceFramework extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, unique: true })
  code: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop({ required: true })
  description: string;

  @Field(() => [ComplianceRequirement])
  @Prop({ type: [Object] })
  requirements: ComplianceRequirement[];

  @Field(() => [GdprArticle])
  @Prop({ type: [Object] })
  gdprArticles: GdprArticle[];

  @Field()
  @Prop({ default: true })
  active: boolean;
}

export const ComplianceFrameworkSchema = SchemaFactory.createForClass(ComplianceFramework);
