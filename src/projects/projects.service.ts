import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project } from './project.schema';

@Injectable()
export class ProjectsService {
  constructor(@InjectModel(Project.name) private projectModel: Model<Project>) {}

  async create(input: { name: string; website: string; companyDescription: string; complianceGoal: string }): Promise<Project> {
    const project = new this.projectModel(input);
    return project.save();
  }

  async findAll(): Promise<Project[]> {
    return this.projectModel.find().sort({ createdAt: -1 });
  }

  async findOne(id: string): Promise<Project | null> {
    return this.projectModel.findById(id);
  }
}
