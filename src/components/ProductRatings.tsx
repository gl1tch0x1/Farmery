import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Rating {
  user: { name: string };
  rating: number;
  comment: string;
}

const ProductRatings: React.FC<{ productId: string; canRate?: boolean }> = ({ productId, canRate }) => {
  const { user } = useAuth();
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [myRating, setMyRating] = useState<number>(0);
  const [myComment, setMyComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/ratings/product/${productId}`);
        setRatings(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load ratings');
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, [productId, submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await axios.post('/api/ratings', {
        productId,
        rating: myRating,
        comment: myComment,
      });
      setSubmitted(true);
      setMyRating(0);
      setMyComment('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2">Product Ratings</h3>
      {loading ? (
        <div>Loading ratings...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : ratings.length === 0 ? (
        <div>No ratings yet.</div>
      ) : (
        <ul className="mb-4">
          {ratings.map((r, idx) => (
            <li key={idx} className="mb-2 border-b pb-2">
              <span className="font-medium">{r.user?.name || 'User'}</span>:
              <span className="ml-2 text-yellow-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
              {r.comment && <span className="ml-2 text-gray-700">{r.comment}</span>}
            </li>
          ))}
        </ul>
      )}
      {canRate && user && !submitted && (
        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label className="block font-medium">Your Rating:</label>
            <select
              value={myRating}
              onChange={e => setMyRating(Number(e.target.value))}
              required
              className="border rounded p-1"
            >
              <option value={0}>Select...</option>
              {[1, 2, 3, 4, 5].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <textarea
              value={myComment}
              onChange={e => setMyComment(e.target.value)}
              placeholder="Leave a comment (optional)"
              className="w-full border rounded p-2"
            />
          </div>
          <button type="submit" disabled={submitting || myRating === 0} className="bg-primary-600 text-white px-4 py-2 rounded">
            {submitting ? 'Submitting...' : 'Submit Rating'}
          </button>
        </form>
      )}
      {submitted && <div className="text-green-600 mt-2">Thank you for your rating!</div>}
    </div>
  );
};

export default ProductRatings; 