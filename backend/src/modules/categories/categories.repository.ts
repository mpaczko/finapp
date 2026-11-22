import { Injectable } from "@nestjs/common";

import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class CategoriesRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.category.findMany({
      where: { user_id: userId },
      orderBy: { id: "asc" },
    });
  }

  findById(userId: string, id: number) {
    return this.prisma.category.findFirst({
      where: { id, user_id: userId },
    });
  }

  create(userId: string, data: { name: string; key: string }) {
    return this.prisma.category.create({
      data: { ...data, user_id: userId },
    });
  }

  update(id: number, data: { name?: string; key?: string }) {
    return this.prisma.category.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.category.delete({
      where: { id },
    });
  }
}
