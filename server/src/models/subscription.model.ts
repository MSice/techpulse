import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ISubscription extends Document {
  userId: Types.ObjectId;
  topics: string[];
  frequency: 'daily' | 'weekly' | 'monthly';
  preferredTime: string;
  preferredDay: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const subscriptionSchema = new Schema<ISubscription>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    topics: {
      type: [String],
      default: [],
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly'],
      default: 'weekly',
    },
    preferredTime: {
      type: String,
      default: '09:00',
    },
    preferredDay: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

subscriptionSchema.index({ userId: 1 });
subscriptionSchema.index({ isActive: 1, frequency: 1 });

export const Subscription = mongoose.model<ISubscription>('Subscription', subscriptionSchema);
