import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/300',
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: [
        'vegetables',
        'fruits',
        'dairy',
        'eggs',
        'meat',
        'bakery',
        'herbs',
        'honey',
        'other'
      ],
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      enum: ['kg', 'lb', 'g', 'oz', 'bunch', 'piece', 'dozen'],
    },
    stockQuantity: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
    },
    isOrganic: {
      type: Boolean,
      default: false,
    },
    isInSeason: {
      type: Boolean,
      default: true,
    },
    harvestDate: {
      type: Date,
    },
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    ratings: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        rating: {
          type: Number,
          min: 1,
          max: 5,
        },
        comment: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Create index for improved search performance
productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);

export default Product;