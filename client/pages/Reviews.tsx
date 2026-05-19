import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, ThumbsUp } from "lucide-react";
import Layout from "@/components/Layout";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  text: string;
  helpful: number;
  verified: boolean;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      author: "Sarah Mitchell",
      rating: 5,
      date: "2 weeks ago",
      title: "Absolutely Exquisite Experience",
      text: "ETTALEBY PLATES exceeded all my expectations. Every dish was a masterpiece, the ambiance was perfect, and the service was impeccable. This is fine dining at its best. I'll be returning soon!",
      helpful: 24,
      verified: true,
    },
    {
      id: "2",
      author: "James Richardson",
      rating: 5,
      date: "1 month ago",
      title: "Perfect for Special Occasions",
      text: "Took my wife here for our anniversary and it was magical. The attention to detail, the presentation of each course, and the sommelier's wine pairings were all world-class. Highly recommended!",
      helpful: 18,
      verified: true,
    },
    {
      id: "3",
      author: "Emma Wilson",
      rating: 5,
      date: "6 weeks ago",
      title: "A Culinary Journey",
      text: "The tasting menu was an incredible journey through flavors and techniques. Chef Ahmad's creativity is evident in every plate. Worth every penny. This is a must-visit restaurant!",
      helpful: 32,
      verified: true,
    },
    {
      id: "4",
      author: "Michael Chen",
      rating: 4,
      date: "2 months ago",
      title: "Exceptional Food, Elegant Setting",
      text: "Outstanding culinary creations and beautiful presentation. The only reason I'm giving 4 stars instead of 5 is the wait time was a bit longer than expected, but the food made it worth it.",
      helpful: 15,
      verified: true,
    },
    {
      id: "5",
      author: "Sophie Laurent",
      rating: 5,
      date: "3 months ago",
      title: "Luxury Dining Perfection",
      text: "This is what luxury dining should be. The Dover Sole was perfection, the soufflé was cloud-like, and the service team made us feel like VIPs. Can't wait for our next visit!",
      helpful: 28,
      verified: true,
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    author: "",
    rating: 5,
    title: "",
    text: "",
  });
  const [reviewErrors, setReviewErrors] = useState<Record<string, string>>({});

  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!newReview.author) errors.author = "Name is required";
    if (!newReview.title) errors.title = "Title is required";
    if (!newReview.text) errors.text = "Review is required";
    if (newReview.text.length < 10)
      errors.text = "Review must be at least 10 characters";

    if (Object.keys(errors).length > 0) {
      setReviewErrors(errors);
    } else {
      const review: Review = {
        id: Math.random().toString(),
        author: newReview.author,
        rating: newReview.rating,
        date: "just now",
        title: newReview.title,
        text: newReview.text,
        helpful: 0,
        verified: false,
      };

      setReviews([review, ...reviews]);
      setNewReview({ author: "", rating: 5, title: "", text: "" });
      setReviewErrors({});
      setIsModalOpen(false);
    }
  };

  const handleReviewChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({
      ...prev,
      [name]:
        name === "rating" ? parseInt(value) : value,
    }));
    if (reviewErrors[name]) {
      setReviewErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <Layout>
      <div className="min-h-screen pt-12 px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block text-primary text-4xl mb-4">✦</div>
            <h1 className="text-5xl font-serif font-bold mb-4">
              Guest Reviews
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Read what our valued guests have to say about their dining
              experience at ETTALEBY PLATES
            </p>
          </motion.div>

          {/* Rating Summary and Add Review Button */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Rating Summary */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-border rounded-lg p-8"
            >
              <h3 className="text-2xl font-serif font-bold mb-6">
                Overall Rating
              </h3>

              {/* Average Rating */}
              <div className="text-center mb-8">
                <div className="text-6xl font-serif font-bold text-primary mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex gap-1 justify-center mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={
                        i < Math.round(averageRating)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {reviews.length} reviews
                </p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-3">
                    <div className="flex gap-1 w-12">
                      {Array.from({ length: rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className="fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${
                            (ratingCounts[rating as keyof typeof ratingCounts] /
                              reviews.length) *
                            100
                          }%`,
                        }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="h-full bg-primary"
                      ></motion.div>
                    </div>
                    <span className="text-xs text-muted-foreground w-6 text-right">
                      {ratingCounts[rating as keyof typeof ratingCounts]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Add Review CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-2 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-8 flex flex-col justify-center"
            >
              <h3 className="text-2xl font-serif font-bold mb-3">
                Share Your Experience
              </h3>
              <p className="text-muted-foreground mb-6">
                Your feedback helps us maintain our high standards and improve
                our service. We'd love to hear about your visit!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Write a Review
              </motion.button>
            </motion.div>
          </div>

          {/* Reviews List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <h3 className="text-2xl font-serif font-bold mb-6">
              Latest Reviews
            </h3>
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-card border border-border rounded-lg p-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {review.author}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {review.date}
                        </p>
                      </div>
                      {review.verified && (
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded">
                          ✓ Verified Guest
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < review.rating
                            ? "fill-primary text-primary"
                            : "text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Title and Text */}
                <h5 className="font-bold text-foreground mb-2">
                  {review.title}
                </h5>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {review.text}
                </p>

                {/* Helpful Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-3 py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ThumbsUp size={16} />
                  <span>Helpful ({review.helpful})</span>
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Add Review Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 z-40"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-card border border-border rounded-lg max-w-2xl mx-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-serif font-bold">Write a Review</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                >
                  <X size={24} className="text-foreground" />
                </motion.button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddReview} className="p-6 space-y-5">
                {/* Name */}
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={newReview.author}
                    onChange={handleReviewChange}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                      reviewErrors.author
                        ? "border-red-500 focus:border-red-500"
                        : "border-border focus:border-primary"
                    }`}
                  />
                  {reviewErrors.author && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-500 mt-1"
                    >
                      {reviewErrors.author}
                    </motion.p>
                  )}
                </div>

                {/* Rating */}
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() =>
                          setNewReview((prev) => ({
                            ...prev,
                            rating: star,
                          }))
                        }
                        className="focus:outline-none"
                      >
                        <Star
                          size={32}
                          className={
                            star <= newReview.rating
                              ? "fill-primary text-primary"
                              : "text-muted-foreground"
                          }
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Review Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={newReview.title}
                    onChange={handleReviewChange}
                    placeholder="Sum up your experience..."
                    className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                      reviewErrors.title
                        ? "border-red-500 focus:border-red-500"
                        : "border-border focus:border-primary"
                    }`}
                  />
                  {reviewErrors.title && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-500 mt-1"
                    >
                      {reviewErrors.title}
                    </motion.p>
                  )}
                </div>

                {/* Review Text */}
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Your Review
                  </label>
                  <textarea
                    name="text"
                    value={newReview.text}
                    onChange={handleReviewChange}
                    placeholder="Share your experience... (minimum 10 characters)"
                    rows={5}
                    className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                      reviewErrors.text
                        ? "border-red-500 focus:border-red-500"
                        : "border-border focus:border-primary"
                    }`}
                  />
                  {reviewErrors.text && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-500 mt-1"
                    >
                      {reviewErrors.text}
                    </motion.p>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    {newReview.text.length} characters
                  </p>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                  >
                    Submit Review
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Layout>
  );
}
