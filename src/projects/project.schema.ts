import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Project extends Document {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop({ required: true })
  website: string;

  @Field()
  @Prop({ required: true })
  companyDescription: string;

  @Field()
  @Prop({ required: true })
  complianceGoal: string;

  @Field()
  @Prop({ default: 'ACTIVE' })
  status: string;

  @Field()
  createdAt: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
