import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import type { IDeliveryZone } from "../models/delivery-zone.interface.js";
import type {
  DeliveryZoneRepositoryResult,
  IDeliveryZoneRepository,
} from "../../application/interfaces/repository/delivery-zone.repository.interface.js";
import { DeliveryZoneEntity } from "../../domain/entities/delivery-zone.entity.js";
import type { DeliveryZoneEntityProps } from "../../domain/entities/delivery-zone.interface.js";
import type { DeliveryZoneRepositoryQuery } from "../../domain/types/delivery-zone.types.js";
import { DeliveryZoneMapper } from "../mappers/delivery-zone.mapper.js";
import mongoose, { Types } from "mongoose";

@injectable()
export class DeliveryZoneRepository implements IDeliveryZoneRepository {
  constructor(
    @inject(TOKENS.DELIVERY_ZONE_MODEL)
    private readonly deliveryZoneModel: MongoModel<IDeliveryZone>,
  ) {}

  // CREATE
  async create(deliveryZone: DeliveryZoneEntity): Promise<DeliveryZoneEntity> {
    const persistenceData = DeliveryZoneMapper.toPersistence(deliveryZone);

    const createdDocument =
      await this.deliveryZoneModel.create(persistenceData);

    return DeliveryZoneMapper.toEntity(createdDocument);
  }

  // FIND BY ID
  async findById(id: string): Promise<DeliveryZoneEntity | null> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }

    const document = await this.deliveryZoneModel
      .findOne({
        _id: new Types.ObjectId(id),
        isDeleted: false,
      })
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // FIND BY CODE
  async findByCode(code: string): Promise<DeliveryZoneEntity | null> {
    const document = await this.deliveryZoneModel
      .findOne({
        code,
        isDeleted: false,
      })
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // FIND BY POSTAL CODE
  async findByPostalCode(
    postalCode: string,
  ): Promise<DeliveryZoneEntity | null> {
    const document = await this.deliveryZoneModel
      .findOne({
        postalCodes: postalCode,
        isActive: true,
        isDeleted: false,
      })
      .sort({ priority: -1, createdAt: -1 })
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // FIND BY CUSTOMER COORDINATES
  async findByCoordinates(
    longitude: number,
    latitude: number,
  ): Promise<DeliveryZoneEntity | null> {
    const filter = {
      boundary: {
        $geoIntersects: {
          $geometry: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
        },
      },
      isActive: true,
      isDeleted: false,
    } as mongoose.QueryFilter<IDeliveryZone>;

    const document = await this.deliveryZoneModel
      .findOne(filter)
      .sort({ priority: -1 })
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // FIND ALL (ADMIN)
  async findAll(
    query: DeliveryZoneRepositoryQuery,
  ): Promise<DeliveryZoneRepositoryResult> {
    const page = Math.max(1, query.page);
    const limit = Math.min(100, Math.max(1, query.limit));
    const skip = (page - 1) * limit;

    const filter: mongoose.QueryFilter<IDeliveryZone> = {
      isDeleted: query.isDeleted ?? false,
    };

    if (query.city) {
      filter.city = query.city;
    }

    if (query.state) {
      filter.state = query.state;
    }

    if (query.country) {
      filter.country = query.country;
    }

    if (query.postalCode) {
      filter.postalCodes = query.postalCode;
    }

    if (query.isActive !== undefined) {
      filter.isActive = query.isActive;
    }

    if (query.search?.trim()) {
      const searchRegex = new RegExp(
        this.escapeRegex(query.search.trim()),
        "i",
      );

      filter.$or = [
        { name: searchRegex },
        { code: searchRegex },
        { description: searchRegex },
        { city: searchRegex },
        { state: searchRegex },
        { country: searchRegex },
      ];
    }

    const allowedSortFields = [
      "name",
      "code",
      "city",
      "state",
      "country",
      "deliveryFee",
      "priority",
      "createdAt",
      "updatedAt",
    ] as const;

    type SortField = (typeof allowedSortFields)[number];

    const sortBy: SortField =
      allowedSortFields.find((field) => field === query.sortBy) ?? "createdAt";

    const sortOrder = query.sortOrder === "asc" ? 1 : -1;

    const [documents, totalItems] = await Promise.all([
      this.deliveryZoneModel
        .find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .exec(),

      this.deliveryZoneModel.countDocuments(filter).exec(),
    ]);

    return {
      items: documents.map((document) => DeliveryZoneMapper.toEntity(document)),
      totalItems,
    };
  }

  // FIND ALL ACTIVE ZONES
  async findAllActive(): Promise<DeliveryZoneEntity[]> {
    const documents = await this.deliveryZoneModel
      .find({
        isActive: true,
        isDeleted: false,
      })
      .sort({ priority: -1, createdAt: -1 })
      .exec();

    return documents.map((document) => DeliveryZoneMapper.toEntity(document));
  }

  // CHECK DUPLICATE CODE
  async existsByCode(code: string, excludeId?: string): Promise<boolean> {
    const filter: mongoose.QueryFilter<IDeliveryZone> = {
      code,
      isDeleted: false,
    };

    if (excludeId && Types.ObjectId.isValid(excludeId)) {
      filter["_id"] = { $ne: new Types.ObjectId(excludeId) };
    }

    const documentExists = await this.deliveryZoneModel.exists(filter).exec();

    return documentExists !== null;
  }

  // UPDATE ZONE
  async update(
    id: string,
    data: Partial<
      Omit<
        DeliveryZoneEntityProps,
        "id" | "createdAt" | "updatedAt" | "createdBy"
      >
    >,
  ): Promise<DeliveryZoneEntity | null> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }

    const { updatedBy, deletedBy, ...fields } = data;

    const updateData: Record<string, unknown> = {
      ...fields,
    };

    if (updatedBy !== undefined) {
      updateData["updatedBy"] =
        updatedBy === null ? null : new Types.ObjectId(updatedBy);
    }

    if (deletedBy !== undefined) {
      updateData["deletedBy"] =
        deletedBy === null ? null : new Types.ObjectId(deletedBy);
    }

    const document = await this.deliveryZoneModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(id),
          isDeleted: false,
        },
        {
          $set: updateData,
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // ACTIVATE / DEACTIVATE
  async updateStatus(
    id: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<DeliveryZoneEntity | null> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(updatedBy)) {
      return null;
    }

    const document = await this.deliveryZoneModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(id),
          isDeleted: false,
        },
        {
          $set: {
            isActive,
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // SOFT DELETE
  async softDelete(
    id: string,
    deletedBy: string,
  ): Promise<DeliveryZoneEntity | null> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(deletedBy)) {
      return null;
    }

    const now = new Date();
    const deletedByObjectId = new Types.ObjectId(deletedBy);

    const document = await this.deliveryZoneModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(id),
          isDeleted: false,
        },
        {
          $set: {
            isDeleted: true,
            isActive: false,
            deletedAt: now,
            deletedBy: deletedByObjectId,
            updatedBy: deletedByObjectId,
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // RESTORE SOFT-DELETED ZONE
  async restore(
    id: string,
    updatedBy: string,
  ): Promise<DeliveryZoneEntity | null> {
    if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(updatedBy)) {
      return null;
    }

    const document = await this.deliveryZoneModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(id),
          isDeleted: true,
        },
        {
          $set: {
            isDeleted: false,
            deletedAt: null,
            deletedBy: null,
            isActive: false,
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? DeliveryZoneMapper.toEntity(document) : null;
  }

  // ESCAPE REGEX SPECIAL CHARACTERS
  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
