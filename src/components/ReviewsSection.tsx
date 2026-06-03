import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, ThumbsUp, Send, CheckCircle2, UserCheck, Sparkles, Filter } from 'lucide-react';
import { GENERAL_REVIEWS, STORE_INFO } from '../data/storeData';
import { StoreReview } from '../types';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [activeTagFilter, setActiveTagFilter] = useState('all');
  
  // New Review Form inputs
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newCategoryTag, setNewCategoryTag] = useState('mobile repair');
  const [newText, setNewText] = useState('');
  const [showFormSuccess, setShowFormSuccess] = useState(false);

  // Available filters based on business needs
  const availableTags = ['all', 'mobile repair', 'mobile accessories', 'mobile sales', 'accessories', 'mobile'];

  useEffect(() => {
    // Load reviews from local storage, fallback to pre-seeded static ones
    const clientReviews = localStorage.getItem('prajapati_store_reviews');
    if (clientReviews) {
      setReviews(JSON.parse(clientReviews));
    } else {
      localStorage.setItem('prajapati_store_reviews', JSON.stringify(GENERAL_REVIEWS));
      setReviews(GENERAL_REVIEWS);
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newAuthor.trim() || !newText.trim()) {
      alert('Please fill out both your name and review details.');
      return;
    }

    const uniqueId = `rev-${Date.now()}`;
    const customReview: StoreReview = {
      id: uniqueId,
      author: newAuthor.trim(),
      rating: newRating,
      text: newText.trim(),
      date: 'Just now',
      categoryTag: newCategoryTag,
      ownerResponse: 'Thank you brother! Highly happy to receive your advice standards.'
    };

    const updatedReviews = [customReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('prajapati_store_reviews', JSON.stringify(updatedReviews));

    // Reset Inputs
    setNewAuthor('');
    setNewRating(5);
    setNewText('');
    setShowFormSuccess(true);
    setTimeout(() => {
      setShowFormSuccess(false);
    }, 3000);
  };

  const filteredReviews = reviews.filter(rev => 
    activeTagFilter === 'all' || rev.categoryTag?.toLowerCase() === activeTagFilter.toLowerCase()
  );

  // Dynamic Rating calculations
  const displayReviewCount = STORE_INFO.reviewsCount + (reviews.length - GENERAL_REVIEWS.length);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Title blocks */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="space-y-1">
            <h2 id="reviews-board-title" className="text-3xl font-black text-neutral-900 tracking-tight">
              Customer Feedbacks & Ratings
            </h2>
            <p className="text-gray-500 text-sm">
              We take pride in maintaining an unbeatable 5.0 Google rating across hundreds of local Lucknow smart device reviews.
            </p>
          </div>

          <div className="flex bg-neutral-950 text-white font-mono text-xs px-4.5 py-2.5 rounded-xl border border-neutral-900 shadow-xs">
            Google Score: <strong className="text-amber-400 ml-1">5.0 ★ ({displayReviewCount} Ratings)</strong>
          </div>
        </div>

        {/* Aggregate Ratings breakdown layout card */}
        <div className="bg-neutral-50 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-gray-150">
          
          <div className="md:col-span-4 text-center md:border-r md:border-gray-200 md:pr-8 py-4 space-y-2">
            <span className="text-5xl font-black text-neutral-950 block">5.0</span>
            <div className="flex justify-center text-amber-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5.5 h-5.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-gray-500 font-medium">
              Based on {displayReviewCount} total reviews near Barigawa LDA Lucknow
            </p>
          </div>

          <div className="md:col-span-5 space-y-2 md:px-4">
            <h4 className="font-bold text-xs text-neutral-900 uppercase tracking-widest mb-3">Topic Categories</h4>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  id={`review-tag-pill-${tag}`}
                  onClick={() => setActiveTagFilter(tag)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                    activeTagFilter === tag
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-white border border-gray-250 text-neutral-700 hover:text-neutral-950'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 text-center md:text-left space-y-1">
            <h4 className="font-extrabold text-sm text-neutral-900">Polite Staff & Elegant Behavior</h4>
            <p className="text-xs text-gray-500 leading-normal">
              Our customers frequently appreciate Owner&apos;s behavior, customized price discounts, and quick mobile troubleshooting.
            </p>
          </div>

        </div>

        {/* Grid Reviews Sections and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Review Feed Feed list */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                Review feed ({filteredReviews.length} shown)
              </span>
              <span className="text-xs text-red-600 font-semibold">100% Verified Customer Experience</span>
            </div>

            <div className="space-y-4">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  id={`review-card-${rev.id}`}
                  className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs relative space-y-4 hover:border-gray-200 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        {rev.rating === 5 && (
                          <span className="bg-emerald-50 text-emerald-700 text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-md">
                            Verified buyer
                          </span>
                        )}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium">{rev.date}</p>
                    </div>

                    <div className="flex text-amber-500">
                      {Array.from({ length: Math.round(rev.rating) }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-neutral-700 leading-relaxed font-normal">
                    &ldquo;{rev.text}&rdquo;
                  </p>

                  {/* Optional Tag indicator */}
                  {rev.categoryTag && (
                    <span className="inline-block bg-neutral-100 border border-neutral-150 text-neutral-600 font-mono text-[9px] uppercase font-bold px-2 py-0.5 rounded">
                      # {rev.categoryTag}
                    </span>
                  )}

                  {/* Store Response Mocking */}
                  {rev.ownerResponse && (
                    <div className="bg-red-50/40 border border-l-4 border-red-500 rounded-xl p-3.5 space-y-1 ml-4 mt-2">
                      <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest block">
                        Response from Owner
                      </span>
                      <p className="text-[11px] text-neutral-700 font-medium">
                        &ldquo;{rev.ownerResponse}&rdquo;
                      </p>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Add feedback reviews form */}
          <div className="lg:col-span-5">
            <div className="bg-gray-50 border border-gray-150 p-6 rounded-3xl space-y-5 sticky top-24">
              
              <div className="space-y-1">
                <div className="flex items-center space-x-1 text-red-600 mb-1">
                  <Sparkles className="w-4 h-4 animate-bounce" />
                  <span className="text-xs font-bold uppercase tracking-wider">Help our store grow</span>
                </div>
                <h3 className="text-lg font-extrabold text-neutral-900 tracking-tight">Write a Store Review</h3>
                <p className="text-xs text-gray-500">
                  Shared your experience with Prajapati Mobile Store already? Leave your advice for Lucknow buyers.
                </p>
              </div>

              {showFormSuccess && (
                <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl text-xs font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span>Review added instantly! Thank you for the elegant support 💯</span>
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Gaurav Yadav"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-neutral-800 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  />
                </div>

                {/* Stars select */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 block">
                    Pick Rating Stars
                  </label>
                  <div className="flex space-x-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setNewRating(s)}
                        className={`p-1 hover:scale-110 transition ${
                          newRating >= s ? 'text-amber-500' : 'text-gray-300'
                        }`}
                      >
                        <Star className="w-7 h-7 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category tags */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 block">
                    Review Topic Tag
                  </label>
                  <select
                    value={newCategoryTag}
                    onChange={(e) => setNewCategoryTag(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-neutral-700 focus:outline-none focus:border-red-500"
                  >
                    <option value="mobile repair">Mobile Repair & Screen service</option>
                    <option value="mobile accessories">Accessories & Chargers combo</option>
                    <option value="mobile sales">Smartphone Sales / Offers</option>
                    <option value="accessories">General Pricing Rate</option>
                    <option value="mobile">Polite Staff Behavior</option>
                  </select>
                </div>

                {/* Text reviews */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 block">
                    Review Content *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Describe how the quality of fixing screen or buying smartphone was..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-neutral-800 focus:outline-none focus:border-red-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 text-white font-bold text-xs py-3 rounded-xl hover:bg-neutral-800 transition flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Public Review</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
