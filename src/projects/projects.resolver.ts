import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ProjectsService } from './projects.service';
import { Project } from './project.schema';

@Resolver(() => Project)
export class ProjectsResolver {
  constructor(private readonly projectsService: ProjectsService) {}

  @Mutation(() => Project)
  async createProject(
    @Args('name') name: string,
    @Args('website') website: string,
    @Args('companyDescription') companyDescription: string,
    @Args('complianceGoal') complianceGoal: string,
  ): Promise<Project> {
    return this.projectsService.create({ name, website, companyDescription, complianceGoal });
  }

  @Query(() => [Project])
  async projects(): Promise<Project[]> {
    return this.projectsService.findAll();
  }

  @Query(() => Project, { nullable: true })
  async project(@Args('id', { type: () => ID }) id: string): Promise<Project | null> {
    return this.projectsService.findOne(id);
  }
}
