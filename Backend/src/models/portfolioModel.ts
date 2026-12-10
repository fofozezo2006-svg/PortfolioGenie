import { Schema, model } from "mongoose";

const projectSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  technologies: {
    type: [String],
    default: [],
  },
  githubUrl: String,
  liveUrl: String,
  image: String
});

const educationSchema = new Schema({
  institution: {
    type: String,
    required: true,
  },
  degree: {
    type: String,
    required: true,
  },
  field: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: Date,
  description: String,
});

const profileSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  skills: {
    type: [String],
    default: [],
  },
  bio: String,
  linkedinProfile: String,
  githubProfile: String,
  email: String,
  jobTitle: String,
  imageUrl: String,
})


const portfolioSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: String,

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    template: {
      type: String,
      enum: ["modern", "warm-editorial", "creative", "glass-tech"],
      default: "modern",
    },

    isPublished: {
      type: Boolean,
      default: false,
    },

    projects: [projectSchema],

    education: [educationSchema],

  profile: profileSchema,
  },
  {
    timestamps: true,
  }
);

const Portfolio = model("Portfolio", portfolioSchema);

export default Portfolio;