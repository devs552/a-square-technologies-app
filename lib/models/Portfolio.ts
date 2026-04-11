import mongoose from "mongoose";

const PortfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    client: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Cloud Computing",
        "AI/ML Solutions",
        "Cybersecurity",
        "Digital Marketing",
        "Custom Software",
      ],
      required: true,
    },
    description: { type: String, required: true },

    technologies: [
      {
        type: String,
      },
    ],

    image: { type: String, required: true }, // uploaded image path
    date: { type: String, required: true },
    link: { type: String, default: "#" },
  },
  { timestamps: true }
);

export default mongoose.models.Portfolio ||
  mongoose.model("Portfolio", PortfolioSchema);