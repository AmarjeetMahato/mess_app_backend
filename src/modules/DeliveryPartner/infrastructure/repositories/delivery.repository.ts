import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryPartner } from "../persistence/deliveryPatner.interface.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import type { IDeliveryPartnerRepository } from "../../application/interfaces/repository/deliveryPatner.response.interface.js";
import type {
  DeliveryPartnerQueryDTO,
  AvailableDeliveryPartnersQueryDTO,
} from "../../application/dto/request/delivery-partner-query.dto.js";
import type { DeliveryPartnerEntity } from "../../domain/entity/deliveryPatner.entity.js";
import mongoose, { Types } from "mongoose";
import { DeliveryPartnerMapper } from "../mappers/delivery.mapper.js";
import type { CreateDeliveryPartnerDTO } from "../../application/dto/request/delivery-partner-create.dto.js";

@injectable()
export class DeliveryPartnerRepository implements IDeliveryPartnerRepository {
  constructor(
    @inject(TOKENS.DELIVERY_PARTNER_MODEL)
    private readonly deliveryPartnerModel: MongoModel<IDeliveryPartner>,
  ) {}

  // --------------------------------------------------
  // PRIVATE HELPERS
  // --------------------------------------------------

  private isValidObjectId(id: string): boolean {
    return Types.ObjectId.isValid(id);
  }

  private toEntity(
    document: IDeliveryPartner | null,
  ): DeliveryPartnerEntity | null {
    if (!document) return null;

    return DeliveryPartnerMapper.toEntity(document);
  }

  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  private buildSearchFilter(query: {
    search?: string | undefined;
    vehicleType?: string | undefined;
    isOnline?: boolean | undefined;
    isAvailable?: boolean | undefined;
    isVerified?: boolean | undefined;
    isSuspended?: boolean | undefined;
  }): mongoose.QueryFilter<IDeliveryPartner> {
    const filter: mongoose.QueryFilter<IDeliveryPartner> = {};

    if (query.vehicleType) {
      filter.vehicleType = query.vehicleType;
    }

    if (query.isOnline !== undefined) {
      filter.isOnline = query.isOnline;
    }

    if (query.isAvailable !== undefined) {
      filter.isAvailable = query.isAvailable;
    }

    if (query.isVerified !== undefined) {
      filter.isVerified = query.isVerified;
    }

    if (query.isSuspended !== undefined) {
      filter["isSuspended"] = query.isSuspended;
    }

    if (query.search?.trim()) {
      const searchRegex = new RegExp(
        this.escapeRegex(query.search.trim()),
        "i",
      );

      filter.$or = [
        { vehicleNumber: searchRegex },
        { licenseNumber: searchRegex },
      ];
    }

    return filter;
  }

  private getSortOptions(
    sortBy?: string,
    sortOrder?: "asc" | "desc",
  ): Record<string, 1 | -1> {
    const allowedFields = [
      "createdAt",
      "updatedAt",
      "totalDeliveries",
      "ratingAvg",
      "vehicleType",
    ];

    const field =
      sortBy && allowedFields.includes(sortBy) ? sortBy : "createdAt";

    return {
      [field]: sortOrder === "asc" ? 1 : -1,
    };
  }

  private getDistanceInMeters(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
  ): number {
    const earthRadius = 6_371_000;
    const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

    const latitudeDifference = toRadians(lat2 - lat1);
    const longitudeDifference = toRadians(lng2 - lng1);

    const value =
      Math.sin(latitudeDifference / 2) ** 2 +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(longitudeDifference / 2) ** 2;

    return earthRadius * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
  }

  // --------------------------------------------------
  // CREATE
  // --------------------------------------------------

  async create(data: CreateDeliveryPartnerDTO): Promise<DeliveryPartnerEntity> {
    const document = await this.deliveryPartnerModel.create(data);

    return DeliveryPartnerMapper.toEntity(document);
  }

  // --------------------------------------------------
  // FIND
  // --------------------------------------------------

  async findById(
    deliveryPartnerId: string,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    const document = await this.deliveryPartnerModel
      .findById(deliveryPartnerId)
      .exec();

    return this.toEntity(document);
  }

  async findByUserId(userId: string): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(userId)) return null;

    const document = await this.deliveryPartnerModel.findOne({ userId }).exec();

    return this.toEntity(document);
  }

  async findByVehicleNumber(
    vehicleNumber: string,
  ): Promise<DeliveryPartnerEntity | null> {
    const document = await this.deliveryPartnerModel
      .findOne({
        vehicleNumber: {
          $regex: `^${this.escapeRegex(vehicleNumber.trim())}$`,
          $options: "i",
        },
      })
      .exec();

    return this.toEntity(document);
  }

  async findByLicenseNumber(
    licenseNumber: string,
  ): Promise<DeliveryPartnerEntity | null> {
    const document = await this.deliveryPartnerModel
      .findOne({
        licenseNumber: {
          $regex: `^${this.escapeRegex(licenseNumber.trim())}$`,
          $options: "i",
        },
      })
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // EXISTS
  // --------------------------------------------------

  async existsByUserId(userId: string): Promise<boolean> {
    if (!this.isValidObjectId(userId)) return false;

    const exists = await this.deliveryPartnerModel.exists({ userId });

    return exists !== null;
  }

  async existsByVehicleNumber(
    vehicleNumber: string,
    excludeId?: string,
  ): Promise<boolean> {
    const filter: mongoose.QueryFilter<IDeliveryPartner> = {
      vehicleNumber: {
        $regex: `^${this.escapeRegex(vehicleNumber.trim())}$`,
        $options: "i",
      },
    };

    if (excludeId && this.isValidObjectId(excludeId)) {
      filter._id = { $ne: new Types.ObjectId(excludeId) };
    }

    return (await this.deliveryPartnerModel.exists(filter)) !== null;
  }

  async existsByLicenseNumber(
    licenseNumber: string,
    excludeId?: string,
  ): Promise<boolean> {
    const filter: mongoose.QueryFilter<IDeliveryPartner> = {
      licenseNumber: {
        $regex: `^${this.escapeRegex(licenseNumber.trim())}$`,
        $options: "i",
      },
    };

    if (excludeId && this.isValidObjectId(excludeId)) {
      filter._id = { $ne: new Types.ObjectId(excludeId) };
    }

    return (await this.deliveryPartnerModel.exists(filter)) !== null;
  }

  // --------------------------------------------------
  // UPDATE PROFILE
  // --------------------------------------------------

  async update(
    deliveryPartnerId: string,
    data: Partial<DeliveryPartnerEntity>,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    // Only allow profile fields to be changed through this method.
    const allowedFields = [
      "vehicleType",
      "vehicleNumber",
      "licenseNumber",
      "updatedBy",
    ] as const;

    const updateData = Object.fromEntries(
      allowedFields
        .filter((field) => data[field] !== undefined)
        .map((field) => [field, data[field]]),
    );

    if (Object.keys(updateData).length === 0) {
      return this.findById(deliveryPartnerId);
    }

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        { $set: updateData },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // LOCATION
  // --------------------------------------------------

  async updateLocation(
    deliveryPartnerId: string,
    latitude: number,
    longitude: number,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        {
          $set: {
            currentLat: latitude,
            currentLng: longitude,
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // ONLINE STATUS
  // --------------------------------------------------

  async updateOnlineStatus(
    deliveryPartnerId: string,
    isOnline: boolean,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    const filter: mongoose.QueryFilter<IDeliveryPartner> = {
      _id: deliveryPartnerId,
    };

    // A partner cannot go online until verified and not suspended.
    if (isOnline) {
      filter.isVerified = true;
      filter["isSuspended"] = { $ne: true };
    }

    const update = isOnline
      ? { $set: { isOnline: true } }
      : {
          $set: {
            isOnline: false,
            isAvailable: false,
          },
        };

    const document = await this.deliveryPartnerModel
      .findOneAndUpdate(filter, update, {
        new: true,
        runValidators: true,
      })
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // AVAILABILITY
  // --------------------------------------------------

  async updateAvailability(
    deliveryPartnerId: string,
    isAvailable: boolean,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    const filter: mongoose.QueryFilter<IDeliveryPartner> = {
      _id: deliveryPartnerId,
    };

    // A partner can become available only when operational.
    if (isAvailable) {
      filter.isOnline = true;
      filter.isVerified = true;
      filter["isSuspended"] = { $ne: true };
    }

    const document = await this.deliveryPartnerModel
      .findOneAndUpdate(
        filter,
        { $set: { isAvailable } },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // VERIFY
  // --------------------------------------------------

  async verify(
    deliveryPartnerId: string,
    verifiedBy: string,
    verifiedAt: Date,
  ): Promise<DeliveryPartnerEntity | null> {
    if (
      !this.isValidObjectId(deliveryPartnerId) ||
      !this.isValidObjectId(verifiedBy)
    ) {
      return null;
    }

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        {
          $set: {
            isVerified: true,
            verifiedBy: new Types.ObjectId(verifiedBy),
            verifiedAt,
            updatedBy: new Types.ObjectId(verifiedBy),
          },
          $unset: {
            rejectionReason: 1,
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // REJECT
  // --------------------------------------------------

  async reject(
    deliveryPartnerId: string,
    rejectionReason: string,
    rejectedBy: string,
  ): Promise<DeliveryPartnerEntity | null> {
    if (
      !this.isValidObjectId(deliveryPartnerId) ||
      !this.isValidObjectId(rejectedBy)
    ) {
      return null;
    }

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        {
          $set: {
            isVerified: false,
            isOnline: false,
            isAvailable: false,
            rejectionReason: rejectionReason.trim(),
            updatedBy: new Types.ObjectId(rejectedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // SUSPEND
  // --------------------------------------------------

  async suspend(
    deliveryPartnerId: string,
    suspendedBy: string,
    suspensionReason: string,
    suspendedAt: Date,
  ): Promise<DeliveryPartnerEntity | null> {
    if (
      !this.isValidObjectId(deliveryPartnerId) ||
      !this.isValidObjectId(suspendedBy)
    ) {
      return null;
    }

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        {
          $set: {
            isSuspended: true,
            isOnline: false,
            isAvailable: false,
            suspendedBy: new Types.ObjectId(suspendedBy),
            suspendedAt,
            suspensionReason: suspensionReason.trim(),
            updatedBy: new Types.ObjectId(suspendedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // REACTIVATE
  // --------------------------------------------------

  async reactivate(
    deliveryPartnerId: string,
    reactivatedBy: string,
  ): Promise<DeliveryPartnerEntity | null> {
    if (
      !this.isValidObjectId(deliveryPartnerId) ||
      !this.isValidObjectId(reactivatedBy)
    ) {
      return null;
    }

    const document = await this.deliveryPartnerModel
      .findOneAndUpdate(
        {
          _id: deliveryPartnerId,
          isSuspended: true,
        },
        {
          $set: {
            isSuspended: false,
            isOnline: false,
            isAvailable: false,
            updatedBy: new Types.ObjectId(reactivatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // DELIVERY COUNTER
  // --------------------------------------------------

  async incrementTotalDeliveries(
    deliveryPartnerId: string,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    const document = await this.deliveryPartnerModel
      .findByIdAndUpdate(
        deliveryPartnerId,
        { $inc: { totalDeliveries: 1 } },
        { new: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // RATING
  // --------------------------------------------------

  async updateRating(
    deliveryPartnerId: string,
    rating: number,
  ): Promise<DeliveryPartnerEntity | null> {
    if (!this.isValidObjectId(deliveryPartnerId)) return null;

    // Calculate the new average atomically to avoid lost updates.
    const document = await this.deliveryPartnerModel
      .findOneAndUpdate(
        { _id: deliveryPartnerId },
        [
          {
            $set: {
              ratingAvg: {
                $divide: [
                  {
                    $add: [
                      { $multiply: ["$ratingAvg", "$ratingCount"] },
                      rating,
                    ],
                  },
                  { $add: ["$ratingCount", 1] },
                ],
              },
              ratingCount: { $add: ["$ratingCount", 1] },
            },
          },
        ],
        { new: true },
      )
      .exec();

    return this.toEntity(document);
  }

  // --------------------------------------------------
  // FIND ALL (ADMIN)
  // --------------------------------------------------

  async findAll(
    query: DeliveryPartnerQueryDTO,
  ): Promise<{ items: DeliveryPartnerEntity[]; totalItems: number }> {
    const page = Math.max(1, query.page);
    const limit = Math.max(1, query.limit);
    const skip = (page - 1) * limit;

    const filter = this.buildSearchFilter(query);
    const sort = this.getSortOptions(query.sortBy, query.sortOrder);

    const [documents, totalItems] = await Promise.all([
      this.deliveryPartnerModel
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .exec(),

      this.deliveryPartnerModel.countDocuments(filter).exec(),
    ]);

    return {
      items: documents.map((document) =>
        DeliveryPartnerMapper.toEntity(document),
      ),
      totalItems,
    };
  }

  // --------------------------------------------------
  // FIND AVAILABLE PARTNERS
  // --------------------------------------------------

  async findAvailablePartners(
    query: AvailableDeliveryPartnersQueryDTO,
  ): Promise<{ items: DeliveryPartnerEntity[]; totalItems: number }> {
    const page = Math.max(1, query.page);
    const limit = Math.max(1, query.limit);
    const skip = (page - 1) * limit;

    const filter: mongoose.QueryFilter<IDeliveryPartner> = {
      isOnline: true,
      isAvailable: true,
      isVerified: true,
      isSuspended: { $ne: true },
    };

    let documents: IDeliveryPartner[];

    const hasCoordinates =
      query.currentLat !== undefined && query.currentLng !== undefined;

    if (hasCoordinates && query.maxDistance !== undefined) {
      // Bounding-box prefilter. Exact distance is checked below.
      const latitudeDelta = query.maxDistance / 111_320;
      const longitudeDelta =
        query.maxDistance /
        (111_320 *
          Math.max(Math.cos((query.currentLat! * Math.PI) / 180), 0.01));

      filter.currentLat = {
        $gte: query.currentLat! - latitudeDelta,
        $lte: query.currentLat! + latitudeDelta,
      };

      filter.currentLng = {
        $gte: query.currentLng! - longitudeDelta,
        $lte: query.currentLng! + longitudeDelta,
      };

      documents = await this.deliveryPartnerModel.find(filter).exec();

      documents = documents.filter((partner) => {
        if (
          partner.currentLat === undefined ||
          partner.currentLng === undefined
        ) {
          return false;
        }

        return (
          this.getDistanceInMeters(
            query.currentLat!,
            query.currentLng!,
            partner.currentLat,
            partner.currentLng,
          ) <= query.maxDistance!
        );
      });

      // Sort nearby results by actual distance.
      documents.sort((a, b) => {
        const distanceA = this.getDistanceInMeters(
          query.currentLat!,
          query.currentLng!,
          a.currentLat!,
          a.currentLng!,
        );

        const distanceB = this.getDistanceInMeters(
          query.currentLat!,
          query.currentLng!,
          b.currentLat!,
          b.currentLng!,
        );

        return distanceA - distanceB;
      });

      const totalItems = documents.length;

      return {
        items: documents
          .slice(skip, skip + limit)
          .map((document) => DeliveryPartnerMapper.toEntity(document)),
        totalItems,
      };
    }

    const [availableDocuments, totalItems] = await Promise.all([
      this.deliveryPartnerModel
        .find(filter)
        .sort({ ratingAvg: -1, totalDeliveries: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),

      this.deliveryPartnerModel.countDocuments(filter).exec(),
    ]);

    documents = availableDocuments;

    return {
      items: documents.map((document) =>
        DeliveryPartnerMapper.toEntity(document),
      ),
      totalItems,
    };
  }

  // --------------------------------------------------
  // DELETE
  // --------------------------------------------------

  async delete(deliveryPartnerId: string): Promise<boolean> {
    if (!this.isValidObjectId(deliveryPartnerId)) return false;

    const result = await this.deliveryPartnerModel
      .deleteOne({ _id: deliveryPartnerId })
      .exec();

    return result.deletedCount > 0;
  }
}
