import { EducationStage, Product, AcademicProfile } from '../types';
import { EDUCATION_COURSES } from '../data/educationHierarchy';

export interface ParsedSearchQuery {
  rawQuery: string;
  detectedStage?: EducationStage;
  detectedCourse?: string;
  detectedStream?: string;
  detectedBoard?: string;
  detectedYearOrSem?: string;
  detectedCategory?: string;
  keywords: string[];
}

export function parseAcademicSearchQuery(query: string): ParsedSearchQuery {
  const normalized = query.toLowerCase().trim();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  let detectedStage: EducationStage | undefined;
  let detectedCourse: string | undefined;
  let detectedStream: string | undefined;
  let detectedBoard: string | undefined;
  let detectedYearOrSem: string | undefined;
  let detectedCategory: string | undefined;

  // 1. Detect Education Stage
  if (/\b(phd|doctorate|research|thesis|fellowship|mphil)\b/.test(normalized)) {
    detectedStage = 'Research';
  } else if (/\b(mba|mtech|msc|mca|mcom|ma|llm|postgrad|masters|postgraduate|pgdm)\b/.test(normalized)) {
    detectedStage = 'Postgraduate';
  } else if (/\b(btech|be|bcom|bsc|bba|bca|mbbs|bpharm|llb|barch|undergrad|bachelor|college)\b/.test(normalized)) {
    detectedStage = 'Undergraduate';
  } else if (/\b(diploma|polytechnic|iti|vocational|trade)\b/.test(normalized)) {
    detectedStage = 'Diploma';
  } else if (/\b(school|1st|2nd|3rd|4th|5th|6th|7th|8th|9th|10th|11th|12th|class|standard|grade|primary|cbse|icse)\b/.test(normalized)) {
    detectedStage = 'School';
  }

  // 2. Detect Specific Course / Class
  if (/\b(1st|first)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '1st Standard';
    detectedStage = 'School';
  } else if (/\b(2nd|second)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '2nd Standard';
    detectedStage = 'School';
  } else if (/\b(3rd|third)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '3rd Standard';
    detectedStage = 'School';
  } else if (/\b(4th|fourth)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '4th Standard';
    detectedStage = 'School';
  } else if (/\b(5th|fifth)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '5th Standard';
    detectedStage = 'School';
  } else if (/\b(6th|sixth)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '6th Standard';
    detectedStage = 'School';
  } else if (/\b(7th|seventh)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '7th Standard';
    detectedStage = 'School';
  } else if (/\b(8th|eighth)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '8th Standard';
    detectedStage = 'School';
  } else if (/\b(9th|ninth)\s*(std|standard|class|grade)?\b/.test(normalized)) {
    detectedCourse = '9th Standard';
    detectedStage = 'School';
  } else if (/\b(10th|tenth|class 10|grade 10|matric|sslc)\b/.test(normalized)) {
    detectedCourse = '10th Standard';
    detectedStage = 'School';
  } else if (/\b(11th\s*sci|11th\s*science|class 11 sci)\b/.test(normalized)) {
    detectedCourse = '11th Science';
    detectedStage = 'School';
  } else if (/\b(11th\s*comm|11th\s*commerce)\b/.test(normalized)) {
    detectedCourse = '11th Commerce';
    detectedStage = 'School';
  } else if (/\b(11th\s*art|11th\s*humanities)\b/.test(normalized)) {
    detectedCourse = '11th Arts / Humanities';
    detectedStage = 'School';
  } else if (/\b(12th\s*sci|12th\s*science|class 12 sci|hsc sci)\b/.test(normalized)) {
    detectedCourse = '12th Science';
    detectedStage = 'School';
  } else if (/\b(12th\s*comm|12th\s*commerce)\b/.test(normalized)) {
    detectedCourse = '12th Commerce';
    detectedStage = 'School';
  } else if (/\b(12th\s*art|12th\s*humanities)\b/.test(normalized)) {
    detectedCourse = '12th Arts / Humanities';
    detectedStage = 'School';
  } else if (/\b(btech|b\.tech|b\.e|be\s|engineering)\b/.test(normalized)) {
    detectedCourse = 'B.E. / B.Tech (Engineering)';
    detectedStage = 'Undergraduate';
  } else if (/\b(bcom|b\.com|commerce)\b/.test(normalized)) {
    detectedCourse = 'B.Com. (Bachelor of Commerce)';
    detectedStage = 'Undergraduate';
  } else if (/\b(bsc|b\.sc|bachelor of science)\b/.test(normalized)) {
    detectedCourse = 'B.Sc. (Bachelor of Science)';
    detectedStage = 'Undergraduate';
  } else if (/\b(mba|pgdm|management)\b/.test(normalized)) {
    detectedCourse = 'MBA / PGDM (Management)';
    detectedStage = 'Postgraduate';
  } else if (/\b(mbbs|medical|bds|anatomy|doctor)\b/.test(normalized)) {
    detectedCourse = 'MBBS / Medical & Dental';
    detectedStage = 'Undergraduate';
  } else if (/\b(polytechnic|diploma)\b/.test(normalized)) {
    detectedCourse = 'Polytechnic Diploma';
    detectedStage = 'Diploma';
  } else if (/\b(iti|fitter|electrician trade)\b/.test(normalized)) {
    detectedCourse = 'ITI (Industrial Training Institute)';
    detectedStage = 'Diploma';
  } else if (/\b(phd|ph\.d|doctorate|research scholar)\b/.test(normalized)) {
    detectedCourse = 'Ph.D. / Doctoral Research';
    detectedStage = 'Research';
  }

  // 3. Detect Stream or Specialization
  if (/\b(cse|computer science|cs|software|coding|it|information tech)\b/.test(normalized)) {
    detectedStream = 'Computer Science & Engineering (CSE)';
  } else if (/\b(mech|mechanical)\b/.test(normalized)) {
    detectedStream = 'Mechanical Engineering';
  } else if (/\b(civil)\b/.test(normalized)) {
    detectedStream = 'Civil Engineering';
  } else if (/\b(finance|accounting|banking|investment)\b/.test(normalized)) {
    detectedStream = 'Finance & Investment Banking';
  } else if (/\b(pcm|physics chem math)\b/.test(normalized)) {
    detectedStream = 'PCM (Physics, Chem, Math)';
  } else if (/\b(pcb|physics chem bio|medical)\b/.test(normalized)) {
    detectedStream = 'PCB (Physics, Chem, Biology)';
  } else if (/\b(ai|artificial intelligence|data science|ml)\b/.test(normalized)) {
    detectedStream = 'Artificial Intelligence & Data Science (AI/DS)';
  }

  // 4. Detect Board
  if (/\b(cbse)\b/.test(normalized)) {
    detectedBoard = 'CBSE';
  } else if (/\b(icse|isc)\b/.test(normalized)) {
    detectedBoard = 'ICSE / ISC';
  } else if (/\b(state board|ssc|hsc)\b/.test(normalized)) {
    detectedBoard = 'State Board';
  }

  // 5. Detect Year or Semester
  if (/\b(1st year|first year|1st yr|freshman|1st prof)\b/.test(normalized)) {
    detectedYearOrSem = '1st Year';
  } else if (/\b(2nd year|second year|2nd yr|sophomore|2nd prof)\b/.test(normalized)) {
    detectedYearOrSem = '2nd Year';
  } else if (/\b(3rd year|third year|3rd yr|junior)\b/.test(normalized)) {
    detectedYearOrSem = '3rd Year';
  } else if (/\b(4th year|fourth year|4th yr|senior|final year)\b/.test(normalized)) {
    detectedYearOrSem = '4th Year';
  } else if (/\b(sem 1|semester 1)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 1';
  } else if (/\b(sem 2|semester 2)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 2';
  } else if (/\b(sem 3|semester 3)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 3';
  } else if (/\b(sem 4|semester 4)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 4';
  } else if (/\b(sem 5|semester 5)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 5';
  } else if (/\b(sem 6|semester 6)\b/.test(normalized)) {
    detectedYearOrSem = 'Semester 6';
  }

  // 6. Detect Product Categories
  if (/\b(kit|bundle|starter|complete set|package)\b/.test(normalized)) {
    detectedCategory = 'Starter Kits';
  } else if (/\b(calculator|fx|casio|electronics)\b/.test(normalized)) {
    detectedCategory = 'Calculators & Electronics';
  } else if (/\b(pyq|previous year|question bank|sample paper|model paper|solved papers)\b/.test(normalized)) {
    detectedCategory = 'Question Banks';
  } else if (/\b(lab|practical|drafter|stethoscope|dissection|observation)\b/.test(normalized)) {
    detectedCategory = 'Lab Essentials';
  } else if (/\b(stationery|pen|pencil|geometry|crayons|compass|notebook|register)\b/.test(normalized)) {
    detectedCategory = 'Stationery';
  } else if (/\b(textbook|book|ncert|oxford|guide)\b/.test(normalized)) {
    detectedCategory = 'Textbooks';
  }

  return {
    rawQuery: query,
    detectedStage,
    detectedCourse,
    detectedStream,
    detectedBoard,
    detectedYearOrSem,
    detectedCategory,
    keywords: tokens
  };
}

export function searchAndRankProducts(
  products: Product[],
  searchQuery: string,
  academicProfile?: AcademicProfile | null
): Product[] {
  if (!searchQuery.trim() && !academicProfile) {
    return products;
  }

  const parsed = searchQuery.trim() ? parseAcademicSearchQuery(searchQuery) : null;
  const lowerQuery = searchQuery.toLowerCase().trim();
  const queryTokens = lowerQuery.split(/\s+/).filter((t) => t.length > 1);

  return [...products]
    .map((product) => {
      let score = 0;
      const pName = product.name.toLowerCase();
      const pSubject = product.subject.toLowerCase();
      const pDesc = product.description.toLowerCase();
      const pBrand = product.brand.toLowerCase();
      const pAuthor = (product.authorOrManufacturer || '').toLowerCase();
      const pCategory = product.category.toLowerCase();
      const pGrades = product.grades.map((g) => g.toLowerCase());
      const pStream = (product.stream || '').toLowerCase();
      const pBoard = (product.board || '').toLowerCase();

      // 1. Direct full match bonus
      if (lowerQuery && pName.includes(lowerQuery)) score += 100;
      if (lowerQuery && pSubject.includes(lowerQuery)) score += 80;

      // 2. Keyword token matching
      queryTokens.forEach((token) => {
        if (pName.includes(token)) score += 25;
        if (pSubject.includes(token)) score += 20;
        if (pGrades.some((g) => g.includes(token))) score += 30;
        if (pStream.includes(token)) score += 25;
        if (pAuthor.includes(token)) score += 20;
        if (pBrand.includes(token)) score += 15;
        if (pDesc.includes(token)) score += 8;
        if (pCategory.includes(token)) score += 15;
      });

      // 3. Parsed academic query matches
      if (parsed) {
        if (parsed.detectedStage && (product.stage === parsed.detectedStage || product.stage === 'All')) {
          score += 40;
        }
        if (parsed.detectedCourse && product.grades.some((g) => g.toLowerCase().includes(parsed.detectedCourse!.toLowerCase()))) {
          score += 60;
        }
        if (parsed.detectedStream && product.stream && product.stream.toLowerCase().includes(parsed.detectedStream.toLowerCase())) {
          score += 50;
        }
        if (parsed.detectedBoard && product.board && (product.board.toLowerCase().includes(parsed.detectedBoard.toLowerCase()) || product.board === 'All Boards')) {
          score += 30;
        }
        if (parsed.detectedCategory && product.category.toLowerCase().includes(parsed.detectedCategory.toLowerCase())) {
          score += 45;
        }
      }

      // 4. Academic profile affinity
      if (academicProfile) {
        if (academicProfile.stage && (product.stage === academicProfile.stage || product.stage === 'All')) {
          score += 20;
        }
        if (academicProfile.courseOrClass && product.grades.some((g) => g.toLowerCase().includes(academicProfile.courseOrClass.toLowerCase()))) {
          score += 50;
        }
        if (academicProfile.streamOrSpecialization && product.stream) {
          if (product.stream.toLowerCase().includes(academicProfile.streamOrSpecialization.toLowerCase()) ||
              academicProfile.streamOrSpecialization.toLowerCase().includes(product.stream.toLowerCase())) {
            score += 40;
          }
        }
        if (academicProfile.board && product.board) {
          if (product.board.toLowerCase().includes(academicProfile.board.toLowerCase()) || product.board === 'All Boards') {
            score += 20;
          }
        }
        if (product.isStarterBundle && academicProfile.courseOrClass && product.recommendedFor?.some((rec) => rec.toLowerCase().includes(academicProfile.courseOrClass.toLowerCase()))) {
          score += 35;
        }
      }

      return { product, score };
    })
    .filter((item) => (!lowerQuery ? true : item.score > 0))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}
