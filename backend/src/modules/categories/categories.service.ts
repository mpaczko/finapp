import { Injectable, NotFoundException } from "@nestjs/common";

import { CategoriesRepository } from "./categories.repository";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";

@Injectable()
export class CategoriesService {
  constructor(private readonly repository: CategoriesRepository) {}

  async findAll(userId: string) {
    const categories = await this.repository.findAll(userId);

    return categories.map((category) => ({
      ...category,
      created_at: category.created_at.toISOString(),
    }));
  }

  async create(userId: string, dto: CreateCategoryDto) {
    const category = await this.repository.create(userId, dto);

    return {
      ...category,
      created_at: category.created_at.toISOString(),
    };
  }

  async update(userId: string, id: number, dto: UpdateCategoryDto) {
    const existing = await this.repository.findById(userId, id);

    if (!existing) {
      throw new NotFoundException("Category not found");
    }

    const category = await this.repository.update(id, dto);

    return {
      ...category,
      created_at: category.created_at.toISOString(),
    };
  }

  async remove(userId: string, id: number) {
    const existing = await this.repository.findById(userId, id);

    if (!existing) {
      throw new NotFoundException("Category not found");
    }

    await this.repository.remove(id);

    return { id };
  }
}
