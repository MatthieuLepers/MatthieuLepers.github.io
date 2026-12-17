import { createEntity } from '@/core/entities/AbstractEntity';
import type { IProject, IRawProject } from '@/core/entities/project/i';
import axiosInstance from '@/core/services/Axios';

import { getProjectsAsRecord } from '@/projects';

export class Project extends createEntity<IProject>() {
  constructor(data: IProject) {
    super(data);
  }

  static async findAll(): Promise<Array<Project>> {
    const staticData = await getProjectsAsRecord();

    try {
      const response = await axiosInstance.get<Array<IRawProject>>('/projects');

      if (response.status !== 200) throw new Error('API is not available');

      return response.data
        .filter(({ id }) => staticData[id] !== undefined)
        .map((raw) => new Project({
          ...staticData[raw.id],
          ...raw,
        }))
      ;
    } catch {
      return Object
        .values(staticData)
        .filter(({ visible }) => visible !== false)
        .map((data) => new Project(data))
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      ;
    }
  }
}
