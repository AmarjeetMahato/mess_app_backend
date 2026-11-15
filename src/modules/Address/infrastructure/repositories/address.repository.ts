import { injectable, inject } from "tsyringe";
import type { MongoModel } from "../../../../database/types/database.types.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IAddressRepository } from "../../application/interfaces/repository/address.repository.interface.js";
import type { AddressEntity } from "../../domain/entities/address.entity.js";
import type {
  AddressCreateInput,
  AddressQuery,
  PaginatedAddresses,
  AddressUpdateInput,
  AdminAddressUpdateInput,
} from "../../domain/types/address.repository.types.js";
import { AddressMapper } from "../mappers/address.mapper.js";
import type { IAddress } from "../persistence/address.schema.js";
import type mongoose from "mongoose";

@injectable()
export class AddressRepository implements IAddressRepository {
  constructor(
    @inject(TOKENS.ADDRESS_MODEL)
    private readonly addressModel: MongoModel<IAddress>,
  ) {}

  // CREATE
  async create(data: AddressCreateInput): Promise<AddressEntity> {
    const document = await this.addressModel.create(data);

    return AddressMapper.toDomain(document);
  }

  // FIND ONE ADDRESS BELONGING TO A USER
  async findByIdAndUserId(
    addressId: string,
    userId: string,
  ): Promise<AddressEntity | null> {
    const document = await this.addressModel
      .findOne({
        _id: addressId,
        userId,
      })
      .exec();

    return document ? AddressMapper.toDomain(document) : null;
  }

  // FIND ALL ADDRESSES BELONGING TO A USER
  async findByUserId(userId: string): Promise<AddressEntity[]> {
    const documents = await this.addressModel
      .find({ userId })
      .sort({ isDefault: -1, createdAt: -1 })
      .exec();

    return documents.map((document) => AddressMapper.toDomain(document));
  }

  // FIND ADDRESS BY ID
  async findById(addressId: string): Promise<AddressEntity | null> {
    const document = await this.addressModel.findById(addressId).exec();

    return document ? AddressMapper.toDomain(document) : null;
  }

  // FIND ALL ADDRESSES WITH FILTERS AND PAGINATION
  async findAll(query: AddressQuery): Promise<PaginatedAddresses> {
    const { page, limit, search, userId, zoneCode, city, isActive, isDefault } =
      query;

    const filter: mongoose.QueryFilter<IAddress> = {};

    if (userId !== undefined) {
      filter.userId = userId;
    }

    if (zoneCode !== undefined) {
      filter.zoneCode = zoneCode;
    }

    if (city !== undefined) {
      filter.city = city;
    }

    if (isActive !== undefined) {
      filter.isActive = isActive;
    }

    if (isDefault !== undefined) {
      filter.isDefault = isDefault;
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );

      filter.$or = [
        { receiverName: searchRegex },
        { receiverPhone: searchRegex },
        { addressLine1: searchRegex },
        { city: searchRegex },
        { postalCode: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;

    const [documents, total] = await Promise.all([
      this.addressModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),

      this.addressModel.countDocuments(filter).exec(),
    ]);

    return {
      items: documents.map((document) => AddressMapper.toDomain(document)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // UPDATE USER ADDRESS
  async updateByIdAndUserId(
    addressId: string,
    userId: string,
    data: AddressUpdateInput,
  ): Promise<AddressEntity | null> {
    const document = await this.addressModel
      .findOneAndUpdate(
        {
          _id: addressId,
          userId,
        },
        {
          $set: data,
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? AddressMapper.toDomain(document) : null;
  }

  // ADMIN UPDATE
  async updateById(
    addressId: string,
    data: AdminAddressUpdateInput,
  ): Promise<AddressEntity | null> {
    const document = await this.addressModel
      .findByIdAndUpdate(
        addressId,
        {
          $set: data,
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? AddressMapper.toDomain(document) : null;
  }

  // SET DEFAULT ADDRESS
  async setDefaultAddress(
    addressId: string,
    userId: string,
  ): Promise<AddressEntity | null> {
    const session = await this.addressModel.db.startSession();

    let updatedDocument: IAddress | null = null;

    try {
      await session.withTransaction(async () => {
        const targetAddress = await this.addressModel
          .findOne({
            _id: addressId,
            userId,
          })
          .session(session)
          .exec();

        if (!targetAddress) {
          return;
        }

        await this.addressModel
          .updateMany({ userId }, { $set: { isDefault: false } }, { session })
          .exec();

        updatedDocument = await this.addressModel
          .findOneAndUpdate(
            {
              _id: addressId,
              userId,
            },
            {
              $set: { isDefault: true },
            },
            {
              new: true,
              runValidators: true,
              session,
            },
          )
          .exec();
      });

      return updatedDocument ? AddressMapper.toDomain(updatedDocument) : null;
    } finally {
      await session.endSession();
    }
  }

  // SOFT DELETE USER ADDRESS
  async softDeleteByIdAndUserId(
    addressId: string,
    userId: string,
    deletedBy: string,
  ): Promise<boolean> {
    const result = await this.addressModel
      .updateOne(
        {
          _id: addressId,
          userId,
          isActive: true,
          deletedBy: deletedBy,
        },
        {
          $set: { isActive: false },
        },
      )
      .exec();

    return result.modifiedCount > 0;
  }

  // ADMIN SOFT DELETE
  async softDeleteById(addressId: string): Promise<boolean> {
    const result = await this.addressModel
      .updateOne(
        {
          _id: addressId,
          isActive: true,
        },
        {
          $set: { isActive: false },
        },
      )
      .exec();

    return result.modifiedCount > 0;
  }
}
