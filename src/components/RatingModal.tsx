import React, { useState } from 'react';
import { Star, X, CheckCircle, ThumbsUp } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetName: string;
  currentLang: Language;
  onSubmitRating: (rating: number, comment: string) => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({
  isOpen,
  onClose,
  targetName,
  currentLang,
  onSubmitRating
}) => {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitRating(rating, feedback);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-xl max-w-sm w-full p-4 sm:p-5 shadow-2xl border border-slate-200 relative">
        <button
          id="close-rating-modal"
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-5">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center mx-auto mb-2.5">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Rating Submitted!</h3>
            <p className="text-xs text-slate-500 mt-0.5">Thank you for strengthening sugarcane community trust.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="text-center mb-3.5">
              <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mx-auto mb-2 font-bold">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">{t.rateExperience}</h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">{targetName}</p>
            </div>

            {/* Star selector */}
            <div className="flex justify-center items-center space-x-1.5 mb-3.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  id={`star-rating-${star}`}
                  className="p-1 text-slate-300 hover:scale-115 transition-transform"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      (hoverRating || rating) >= star
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mb-3">
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                Feedback Remarks (Optional)
              </label>
              <textarea
                id="rating-feedback-input"
                rows={2}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Fair pricing, quick weighbridge processing, punctual transport..."
                className="w-full text-xs rounded-md border border-slate-200 p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
              />
            </div>

            <button
              id="submit-rating-btn"
              type="submit"
              className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md font-bold uppercase tracking-wider text-xs shadow-sm transition-colors flex items-center justify-center space-x-1.5"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{t.submitRating}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
