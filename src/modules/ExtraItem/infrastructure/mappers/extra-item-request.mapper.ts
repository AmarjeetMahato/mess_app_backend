import { Types } from "mongoose";
import type { CreateExtraItemDTO } from "../../application/dtos/request/extra-item-create.dto.js";
import type { UpdateExtraItemDTO } from "../../application/dtos/request/extra-item-update.dto.js";
import type { ExtraItemEntityProps } from "../../domain/entity/extra-item.entity.interface.js";

export type ExtraItemUpdateData = Partial<
  Pick<
    ExtraItemEntityProps,
    "name" | "price" | "imageUrl" | "category" | "stock"
  >
>;

export class ExtraItemRequestMapper {
  static toCreateEntityProps(
    restaurantId: string,
    createdBy: string,
    dto: CreateExtraItemDTO,
  ): ExtraItemEntityProps {
    const now = new Date();

    return {
      id: new Types.ObjectId().toString(),
      restaurantId,

      name: dto.name.trim(),
      price: dto.price,
      imageUrl: dto.imageUrl ?? "",
      category: dto.category ?? "General",

      isActive: true,
      stock: dto.stock ?? -1,

      createdBy,
      updatedBy: null,
      deletedBy: null,
      deletedAt: null,
      isDeleted: false,

      createdAt: now,
      updatedAt: now,
    };
  }

  static toUpdateData(dto: UpdateExtraItemDTO): ExtraItemUpdateData {
    return {
      ...(dto.name !== undefined && {
        name: dto.name.trim(),
      }),

      ...(dto.price !== undefined && {
        price: dto.price,
      }),

      ...(dto.imageUrl !== undefined && {
        imageUrl: dto.imageUrl.trim(),
      }),

      ...(dto.category !== undefined && {
        category: dto.category,
      }),

      ...(dto.stock !== undefined && {
        stock: dto.stock,
      }),
    };
  }
}
