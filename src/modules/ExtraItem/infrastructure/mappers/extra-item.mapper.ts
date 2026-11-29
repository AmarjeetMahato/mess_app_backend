import { Types } from "mongoose";
import type { ExtraItemEntityProps } from "../../domain/entity/extra-item.entity.interface.js";
import { ExtraItemEntity } from "../../domain/entity/extraItem.entity.js";
import type { IExtraItem } from "../models/extraItem.interface.js";

export class ExtraItemMapper {
  static toEntity(doc: IExtraItem): ExtraItemEntity {
    const props: ExtraItemEntityProps = {
      id: doc._id.toString(),
      restaurantId: doc.restaurantId.toString(),

      name: doc.name,
      price: doc.price,
      imageUrl: doc.imageUrl,
      category: doc.category as ExtraItemEntityProps["category"],

      isActive: doc.isActive,
      stock: doc.stock,

      createdBy: doc.createdBy.toString(),
      updatedBy: doc.updatedBy?.toString() ?? null,
      deletedBy: doc.deletedBy?.toString() ?? null,
      deletedAt: doc.deletedAt ?? null,
      isDeleted: doc.isDeleted,

      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };

    return new ExtraItemEntity(props);
  }

  static toPersistence(entity: ExtraItemEntity): Partial<IExtraItem> {
    const props = entity.toObject();

    return {
      _id: new Types.ObjectId(props.id),
      restaurantId: new Types.ObjectId(props.restaurantId),

      name: props.name,
      price: props.price,
      imageUrl: props.imageUrl,
      category: props.category,

      isActive: props.isActive,
      stock: props.stock,

      createdBy: new Types.ObjectId(props.createdBy),
      updatedBy: props.updatedBy ? new Types.ObjectId(props.updatedBy) : null,
      deletedBy: props.deletedBy ? new Types.ObjectId(props.deletedBy) : null,
      deletedAt: props.deletedAt,
      isDeleted: props.isDeleted,

      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    } as Partial<IExtraItem>;
  }
}
