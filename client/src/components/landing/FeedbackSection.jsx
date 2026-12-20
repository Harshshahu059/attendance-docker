import { motion } from "motion/react";
import { useState } from "react";
import { FiMessageCircle, FiSend, FiStar } from "react-icons/fi";
import "./style/FeedbackSection.css";
import { useDispatch, useSelector } from "react-redux";
import { feedbackSend } from "../../store/feedback";

export function FeedbackSection() {
  const [rating, setRating] = useState(5);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const {feedbackLoading} = useSelector((state)=>state.feedback)
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dispatch(feedbackSend({
      name: event.target.fullName.value,
      email: event.target.email.value,
      role: event.target.role.value,
      rating,
      message: event.target.feedbackMessage.value,
    }))
    event.target.reset();
  };

  return (
    <section id="feedback" className="feedback-section">
      <div className="feedback-glow feedback-glow-left" />
      <div className="feedback-glow feedback-glow-right" />

      <div className="feedback-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="feedback-header"
        >
          <span className="feedback-badge">Your Opinion Matters</span>
          <h2>Share Your Feedback</h2>
          <p>
            Tell us what you love and what we can improve. Your input helps us build a
            better attendance experience for everyone.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="feedback-panel"
        >
          <div className="feedback-side-card">
            <div className="feedback-icon-wrap">
              <FiMessageCircle size={28} />
            </div>
            <h3>Quick and easy</h3>
            <p>
              It takes less than a minute. We review every response to continuously improve
              the platform.
            </p>
          </div>

          <form className="feedback-form" method="post" onSubmit={handleSubmit}>
            <div className="feedback-input-grid">
              <label>
                <span>Full Name</span>
                <input type="text" name="fullName" placeholder="Enter your name" required />
              </label>

              <label>
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>

            <label>
              <span>Your Role</span>
              <select name="role" defaultValue="student" required>
                <option value="student">Vistor</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Student</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            <div className="feedback-rating">
              <span>How would you rate your experience?</span>
              <div className="feedback-stars" role="radiogroup" aria-label="Rate your experience">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`feedback-star-btn ${rating >= value ? "active" : ""}`}
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} star${value > 1 ? "s" : ""}`}
                  >
                    <FiStar size={19} />
                  </button>
                ))}
              </div>
            </div>

            <label>
              <span>Feedback</span>
              <textarea
                name="feedbackMessage"
                rows="5"
                placeholder="Share your thoughts, ideas, or any issues you've noticed..."
                required
              />
            </label>

            <div className="feedback-footer">
              <button className="feedback-submit-btn" type="submit">
                {feedbackLoading ? "Sending..." : "Send Feedback"}
                <FiSend size={16} />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}