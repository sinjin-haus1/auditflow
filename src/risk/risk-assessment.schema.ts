import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class RiskAssessment extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  auditId: string;

  @Field()
  @Prop({ required: true })
  riskType: string;

  @Field()
  @Prop({ required: true })
  severity: string;

  @Field(() => Float)
  @Prop({ required: true })
  probability: number;

  @Field(() => Float)
  @Prop({ required: true })
  impact: number;

  @Field()
  @Prop()
  mitigation: string;

  @Field()
  @Prop()
  status: string;
}

export const RiskAssessmentSchema = SchemaFactory.createForClass(RiskAssessment);
