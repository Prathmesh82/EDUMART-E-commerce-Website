import { ProductReview } from '../types';

export const INITIAL_PRODUCT_REVIEWS: Record<string, ProductReview[]> = {
  'prod-pri-1': [
    {
      id: 'rev-pri1-1',
      productId: 'prod-pri-1',
      userName: 'Priya Sharma (Parent / Guardian)',
      academicLevel: 'Class 1 • CBSE',
      rating: 5,
      title: 'Complete set with excellent print quality and durable notebooks',
      comment: 'This bundle saved us trips to multiple bookshops. All the prescribed NCERT 1st standard workbooks and Phonics readers were in pristine condition. The Faber-Castell crayons and four-line notebooks are top tier.',
      helpfulCount: 24,
      verifiedPurchase: true,
      createdAt: '3 days ago',
      recommendedUse: 'Full Academic Year'
    },
    {
      id: 'rev-pri1-2',
      productId: 'prod-pri-1',
      userName: 'Aarav M.',
      academicLevel: 'Class 1 • State Board',
      rating: 5,
      title: 'Very colorful illustrations that keep kids engaged',
      comment: 'The environmental studies pictorial guide is very intuitive. My younger brother loves reading the stories and solving the sticker exercises.',
      helpfulCount: 11,
      verifiedPurchase: true,
      createdAt: '1 week ago',
      recommendedUse: 'Classwork & Homework'
    }
  ],
  'prod-eng-1': [
    {
      id: 'rev-eng1-1',
      productId: 'prod-eng-1',
      userName: 'Rohit Kulkarni',
      academicLevel: 'B.Tech CSE • 2nd Year (Sem 3)',
      rating: 5,
      title: 'The definitive bible for Data Structures & Algorithms',
      comment: 'Cormen (CLRS) needs no introduction. Clean printing with clear pseudocode. Helped me ace my tree traversals and dynamic programming mid-terms. Must buy for computer science undergraduates!',
      helpfulCount: 42,
      verifiedPurchase: true,
      createdAt: '2 days ago',
      recommendedUse: 'Semester Exam & Placement Prep'
    },
    {
      id: 'rev-eng1-2',
      productId: 'prod-eng-1',
      userName: 'Ananya Sen',
      academicLevel: 'B.Tech IT • 3rd Year',
      rating: 4,
      title: 'In-depth proofs and rigorous explanations',
      comment: 'Very thorough explanations of graph algorithms and greedy methods. Paperback binding is sturdy and pages do not smudge with highlighters.',
      helpfulCount: 18,
      verifiedPurchase: true,
      createdAt: '2 weeks ago',
      recommendedUse: 'GATE CSE & Coding Rounds'
    }
  ],
  'prod-eng-2': [
    {
      id: 'rev-eng2-1',
      productId: 'prod-eng-2',
      userName: 'Aditya Verma',
      academicLevel: 'B.Tech ECE • 1st Year',
      rating: 5,
      title: 'Fast computation speed and crisp natural textbook display',
      comment: 'Casio FX-991CW is approved for all university engineering semester examinations. Matrix multiplications and polynomial root solving take seconds. QR code graph preview is a lifesaver!',
      helpfulCount: 56,
      verifiedPurchase: true,
      createdAt: 'Yesterday',
      recommendedUse: 'Engineering Mathematics & Labs'
    }
  ],
  'prod-med-1': [
    {
      id: 'rev-med1-1',
      productId: 'prod-med-1',
      userName: 'Dr. Tanya Joseph (Intern)',
      academicLevel: 'MBBS • 1st Professional Year',
      rating: 5,
      title: 'Crystal clear anatomical diagrams and clinical correlations',
      comment: 'BD Chaurasia is indispensable for Gross Anatomy dissection halls. The 4-volume set covers Upper Limb, Thorax, Head-Neck-Brain, and Abdomen with neurovascular tables.',
      helpfulCount: 39,
      verifiedPurchase: true,
      createdAt: '5 days ago',
      recommendedUse: 'Dissection Hall & Viva Voce'
    }
  ],
  'prod-sec-1': [
    {
      id: 'rev-sec1-1',
      productId: 'prod-sec-1',
      userName: 'Rishi Patel',
      academicLevel: '10th Standard • CBSE Board',
      rating: 5,
      title: 'Topper choice for 10th Board Exam 100/100 target',
      comment: 'RD Sharma Class 10 has rigorous problem sets for Quadratic Equations and Trigonometry. Solved examples make tough NCERT exemplar problems simple to understand.',
      helpfulCount: 31,
      verifiedPurchase: true,
      createdAt: '4 days ago',
      recommendedUse: 'Board Exam Preparation'
    }
  ]
};

// Local storage key for dynamic reviews
const STORAGE_KEY = 'edumart_product_reviews_v1';

export function getProductReviews(productId: string): ProductReview[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const customReviews: Record<string, ProductReview[]> = stored ? JSON.parse(stored) : {};
    
    const initial = INITIAL_PRODUCT_REVIEWS[productId] || generateDefaultReviews(productId);
    const userAdded = customReviews[productId] || [];
    
    return [...userAdded, ...initial];
  } catch {
    return INITIAL_PRODUCT_REVIEWS[productId] || generateDefaultReviews(productId);
  }
}

export function saveProductReview(productId: string, review: ProductReview): ProductReview[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const customReviews: Record<string, ProductReview[]> = stored ? JSON.parse(stored) : {};
    
    if (!customReviews[productId]) {
      customReviews[productId] = [];
    }
    
    customReviews[productId].unshift(review);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customReviews));
    return getProductReviews(productId);
  } catch (e) {
    console.error('Failed to save review to storage', e);
    return [review];
  }
}

function generateDefaultReviews(productId: string): ProductReview[] {
  return [
    {
      id: `rev-gen-${productId}-1`,
      productId,
      userName: 'Kavita Nair',
      academicLevel: 'Verified Student',
      rating: 5,
      title: 'Syllabus compliant & very helpful for exams',
      comment: 'Authentic edition with latest curriculum changes. High-grade paper quality and crisp font readability. Arrived on time in protective cardboard packing.',
      helpfulCount: 14,
      verifiedPurchase: true,
      createdAt: '3 days ago',
      recommendedUse: 'Exam Prep & Class Notes'
    },
    {
      id: `rev-gen-${productId}-2`,
      productId,
      userName: 'Saurabh Joshi',
      academicLevel: 'Verified Student',
      rating: 4,
      title: 'Good value and complete reference guide',
      comment: 'Covers all required conceptual theories and practice exercises recommended by faculties. Recommended for peer study groups.',
      helpfulCount: 7,
      verifiedPurchase: true,
      createdAt: '1 week ago',
      recommendedUse: 'Self-Study'
    }
  ];
}
