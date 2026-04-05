import mongoose, { Schema, models } from "mongoose";

const RatingSchema = new Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    movieId: { type: Number, required: true },
    rating: { type: String, enum: ["up", "down"], required: true },
    genres: [{ type: Number }], // Array of TMDB genre IDs helps with recommendations
  },
  { timestamps: true }
);

// Optimize query for recommending based on user's specific movie ratings
RatingSchema.index({ userId: 1, movieId: 1 }, { unique: true });

const Rating = models.Rating || mongoose.model("Rating", RatingSchema);
export default Rating;
