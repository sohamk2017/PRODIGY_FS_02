import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcrypt';

// Admin Schema and Model
export interface IAdmin extends Document {
  email: string;
  password: string;
  createdAt: Date;
  comparePassword(password: string): Promise<boolean>;
}

const adminSchema = new Schema<IAdmin>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
adminSchema.pre<IAdmin>('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Method to compare passwords
adminSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

// Employee Schema and Model
export interface IEmployee extends Document {
  fullName: string;
  email: string;
  phoneNumber: string;
  department: string;
  position?: string;
  salary?: number;
  dateOfJoining?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const employeeSchema = new Schema<IEmployee>(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['HR', 'Engineering', 'Sales', 'Marketing', 'Finance', 'Operations'],
    },
    position: {
      type: String,
      default: 'Staff',
    },
    salary: {
      type: Number,
      min: 0,
    },
    dateOfJoining: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Create or get models
export const Admin = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', adminSchema);
export const Employee =
  mongoose.models.Employee || mongoose.model<IEmployee>('Employee', employeeSchema);
