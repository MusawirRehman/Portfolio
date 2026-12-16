import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database & SQL', 'Agentic AI', 'Tools & DevOps'],
      required: true,
    },
    proficiency: {
      type: Number,
      min: 1,
      max: 100,
      default: 85,
    },
    icon: {
      type: String,
      maxlength: 50,
      default: 'Code',
    },
    description: {
      type: String,
      maxlength: 500,
      default: '',
    },
    isHighlight: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Skill = mongoose.models.Skill || mongoose.model('Skill', skillSchema);
export default Skill;
