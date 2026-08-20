import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Wrench, 
  Award, 
  Microscope, 
  ChevronRight, 
  Check, 
  Sparkles, 
  ArrowRight,
  RotateCcw,
  Book,
  Cpu,
  Briefcase,
  FlaskConical,
  HeartPulse,
  Scale,
  Smile,
  Zap,
  TrendingUp,
  Palette,
  Terminal,
  Hammer
} from 'lucide-react';
import { EducationStage, AcademicProfile, EducationLevelOption } from '../types';
import { 
  EDUCATION_STAGES, 
  EDUCATION_COURSES, 
  POPULAR_PROFILES, 
  getCoursesByStage,
  formatAcademicProfileLabel 
} from '../data/educationHierarchy';

interface EducationSelectorProps {
  currentProfile: AcademicProfile;
  onSelectProfile: (profile: AcademicProfile) => void;
  onExploreClassPortal?: () => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const EducationSelector: React.FC<EducationSelectorProps> = ({
  currentProfile,
  onSelectProfile,
  onExploreClassPortal,
  isModal = false,
  onClose
}) => {
  const [selectedStage, setSelectedStage] = useState<EducationStage>(currentProfile?.stage || 'Undergraduate');
  const [selectedCourse, setSelectedCourse] = useState<EducationLevelOption | null>(() => {
    return EDUCATION_COURSES.find(c => c.name === currentProfile?.courseOrClass) || EDUCATION_COURSES.find(c => c.stage === 'Undergraduate') || null;
  });
  const [selectedBoard, setSelectedBoard] = useState<string>(currentProfile?.board || 'CBSE');
  const [selectedStream, setSelectedStream] = useState<string>(currentProfile?.streamOrSpecialization || '');
  const [selectedYear, setSelectedYear] = useState<string>(currentProfile?.year || '');
  const [selectedSemester, setSelectedSemester] = useState<string>(currentProfile?.semester || '');
  const [activeStep, setActiveStep] = useState<number>(1);

  // Sync with course selection changes
  useEffect(() => {
    if (selectedCourse) {
      if (selectedCourse.availableBoards && selectedCourse.availableBoards.length > 0) {
        if (!selectedCourse.availableBoards.includes(selectedBoard)) {
          setSelectedBoard(selectedCourse.availableBoards[0]);
        }
      }
      if (selectedCourse.streams && selectedCourse.streams.length > 0) {
        if (!selectedCourse.streams.includes(selectedStream)) {
          setSelectedStream(selectedCourse.streams[0]);
        }
      } else if (selectedCourse.specializations && selectedCourse.specializations.length > 0) {
        if (!selectedCourse.specializations.includes(selectedStream)) {
          setSelectedStream(selectedCourse.specializations[0]);
        }
      }
      if (selectedCourse.years && selectedCourse.years.length > 0) {
        if (!selectedCourse.years.includes(selectedYear)) {
          setSelectedYear(selectedCourse.years[0]);
        }
      }
      if (selectedCourse.semesters && selectedCourse.semesters.length > 0) {
        if (!selectedCourse.semesters.includes(selectedSemester)) {
          setSelectedSemester(selectedCourse.semesters[0]);
        }
      }
    }
  }, [selectedCourse]);

  const handleStageSelect = (stage: EducationStage) => {
    setSelectedStage(stage);
    const availableCourses = getCoursesByStage(stage);
    if (availableCourses.length > 0) {
      const defaultC = availableCourses[0];
      setSelectedCourse(defaultC);
      setSelectedBoard(defaultC.availableBoards?.[0] || 'CBSE');
      setSelectedStream(defaultC.streams?.[0] || defaultC.specializations?.[0] || '');
      setSelectedYear(defaultC.years?.[0] || '');
      setSelectedSemester(defaultC.semesters?.[0] || '');
    }
    setActiveStep(2);
  };

  const handleCourseSelect = (course: EducationLevelOption) => {
    setSelectedCourse(course);
    setSelectedBoard(course.availableBoards?.[0] || 'CBSE');
    setSelectedStream(course.streams?.[0] || course.specializations?.[0] || '');
    setSelectedYear(course.years?.[0] || '');
    setSelectedSemester(course.semesters?.[0] || '');

    // If course has streams, specializations or boards, go to step 3, else complete
    if (course.availableBoards?.length || course.streams?.length || course.specializations?.length) {
      setActiveStep(3);
    } else if (course.years?.length || course.semesters?.length) {
      setActiveStep(4);
    } else {
      finalizeSelection(course, undefined, undefined, undefined, undefined);
    }
  };

  const finalizeSelection = (
    course = selectedCourse,
    board = selectedBoard,
    stream = selectedStream,
    year = selectedYear,
    sem = selectedSemester
  ) => {
    if (!course) return;

    const newProfile: AcademicProfile = {
      stage: selectedStage,
      courseOrClass: course.name,
      board: course.availableBoards?.length ? board : undefined,
      streamOrSpecialization: (course.streams?.length || course.specializations?.length) ? stream : undefined,
      year: course.years?.length ? year : undefined,
      semester: course.semesters?.length ? sem : undefined,
      label: formatAcademicProfileLabel({
        stage: selectedStage,
        courseOrClass: course.name,
        board: course.availableBoards?.length ? board : undefined,
        streamOrSpecialization: (course.streams?.length || course.specializations?.length) ? stream : undefined,
        year: course.years?.length ? year : undefined,
        semester: course.semesters?.length ? sem : undefined,
      })
    };

    onSelectProfile(newProfile);
    if (onExploreClassPortal) {
      onExploreClassPortal();
    }
    if (onClose) {
      onClose();
    }
  };

  const handleQuickProfileSelect = (profile: AcademicProfile) => {
    onSelectProfile(profile);
    if (onExploreClassPortal) {
      onExploreClassPortal();
    }
    if (onClose) {
      onClose();
    }
  };

  const coursesInStage = getCoursesByStage(selectedStage);

  // Helper to render icon for stages and courses
  const getStageIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Microscope': return <Microscope className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'FlaskConical': return <FlaskConical className="w-5 h-5" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'Smile': return <Smile className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Hammer': return <Hammer className="w-5 h-5" />;
      default: return <Book className="w-5 h-5" />;
    }
  };

  const hasSpecialization = selectedCourse && (
    (selectedCourse.availableBoards && selectedCourse.availableBoards.length > 0) ||
    (selectedCourse.streams && selectedCourse.streams.length > 0) ||
    (selectedCourse.specializations && selectedCourse.specializations.length > 0)
  );

  const hasYearOrSem = selectedCourse && (
    (selectedCourse.years && selectedCourse.years.length > 0) ||
    (selectedCourse.semesters && selectedCourse.semesters.length > 0)
  );

  return (
    <div className={`bg-white rounded-2xl ${isModal ? 'p-6' : 'p-6 md:p-8 shadow-sm border border-slate-200/80'}`}>
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-blue-600 uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Personalization Engine</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Select Your Class / Course
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Covering your complete educational journey from 1st Standard to Post Graduation & Research
          </p>
        </div>

        {/* Current Active Profile Pill */}
        <div className="flex items-center gap-2 bg-blue-50/80 border border-blue-200/70 px-3.5 py-2 rounded-xl shrink-0">
          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <div className="text-xs">
            <span className="text-slate-500 font-medium block">Current Profile:</span>
            <span className="font-bold text-blue-900 truncate max-w-[240px] block">
              {currentProfile.label}
            </span>
          </div>
        </div>
      </div>

      {/* Popular Fast-Select Badges */}
      <div className="py-4 border-b border-slate-100">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          Popular Fast Picks:
        </span>
        <div className="flex flex-wrap gap-2">
          {POPULAR_PROFILES.map((p, idx) => {
            const isMatch = currentProfile.label === p.label;
            return (
              <button
                key={idx}
                id={`popular-profile-btn-${idx}`}
                onClick={() => handleQuickProfileSelect(p)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  isMatch 
                    ? 'bg-blue-600 text-white shadow-sm font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-slate-200/60'
                }`}
              >
                {isMatch && <Check className="w-3 h-3" />}
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Step Progress Breadcrumb Bar */}
      <div className="py-4 grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-slate-100">
        {[
          { num: 1, title: '1. Education Stage', active: activeStep === 1, done: activeStep > 1, val: selectedStage },
          { num: 2, title: '2. Class / Course', active: activeStep === 2, done: activeStep > 2, val: selectedCourse?.name },
          { num: 3, title: '3. Stream / Board', active: activeStep === 3, done: activeStep > 3, val: selectedStream || selectedBoard || 'Standard' },
          { num: 4, title: '4. Year / Sem', active: activeStep === 4, done: activeStep > 4, val: selectedYear || selectedSemester || 'All Years' },
        ].map((step) => (
          <button
            key={step.num}
            id={`wizard-step-btn-${step.num}`}
            onClick={() => setActiveStep(step.num)}
            className={`text-left p-2.5 rounded-xl border transition flex flex-col justify-between ${
              step.active
                ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-500/20'
                : step.done
                ? 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70'
                : 'border-slate-100 bg-white opacity-60 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span className={`font-semibold ${step.active ? 'text-blue-700' : 'text-slate-500'}`}>
                {step.title}
              </span>
              {step.done && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </div>
            <span className="text-xs font-medium text-slate-800 truncate">
              {step.val || 'Select...'}
            </span>
          </button>
        ))}
      </div>

      {/* Step Content Area */}
      <div className="pt-6 min-h-[300px]">
        
        {/* ==================================================================== */}
        {/* STEP 1: EDUCATION STAGE */}
        {/* ==================================================================== */}
        {activeStep === 1 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                Step 1: Choose Your Educational Level
              </h3>
              <span className="text-xs text-slate-400">Select one stage to proceed</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {EDUCATION_STAGES.map((stage) => {
                const isSelected = selectedStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    id={`stage-card-${stage.id.toLowerCase()}`}
                    onClick={() => handleStageSelect(stage.id)}
                    className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between group ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-600/20 shadow-sm'
                        : 'border-slate-200 hover:border-blue-400 bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`p-2.5 rounded-lg ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-blue-100 group-hover:text-blue-700'
                        }`}>
                          {getStageIcon(stage.icon)}
                        </div>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-1">
                        {stage.label}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {stage.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition">
                      <span>Select Courses</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* STEP 2: CLASS / COURSE */}
        {/* ==================================================================== */}
        {activeStep === 2 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                  Step 2: Choose Class / Degree Program in {selectedStage}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Showing all curriculums and programs under {selectedStage}
                </p>
              </div>
              <button
                onClick={() => setActiveStep(1)}
                className="text-xs text-blue-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Change Stage
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {coursesInStage.map((course) => {
                const isSelected = selectedCourse?.id === course.id;
                return (
                  <button
                    key={course.id}
                    id={`course-card-${course.id}`}
                    onClick={() => handleCourseSelect(course)}
                    className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between group ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20 shadow-sm'
                        : 'border-slate-200 hover:border-blue-300 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {course.subStage || course.stage}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-blue-600 transition">
                        {course.name}
                      </h4>
                      {course.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400 group-hover:text-blue-600">
                      <span>{course.streams?.length ? `${course.streams.length} Streams` : course.availableBoards?.length ? `${course.availableBoards.length} Boards` : 'Curriculum'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-between items-center border-t border-slate-100 pt-4">
              <button
                onClick={() => setActiveStep(1)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Back to Stages
              </button>
              {selectedCourse && (
                <button
                  id="course-next-btn"
                  onClick={() => {
                    if (hasSpecialization) setActiveStep(3);
                    else if (hasYearOrSem) setActiveStep(4);
                    else finalizeSelection();
                  }}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* STEP 3: STREAM / SPECIALIZATION / BOARD */}
        {/* ==================================================================== */}
        {activeStep === 3 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                  Step 3: Stream, Specialization or Examination Board
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Selected Course: <span className="font-semibold text-slate-700">{selectedCourse?.name}</span>
                </p>
              </div>
              <button
                onClick={() => setActiveStep(2)}
                className="text-xs text-blue-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Change Course
              </button>
            </div>

            {/* If Boards exist */}
            {selectedCourse?.availableBoards && selectedCourse.availableBoards.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Examination Board:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedCourse.availableBoards.map((b) => {
                    const isB = selectedBoard === b;
                    return (
                      <button
                        key={b}
                        id={`board-btn-${b.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => setSelectedBoard(b)}
                        className={`p-3 rounded-xl border text-sm font-semibold transition flex items-center justify-between ${
                          isB
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span>{b}</span>
                        {isB && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* If Streams exist */}
            {selectedCourse?.streams && selectedCourse.streams.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Department / Stream:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCourse.streams.map((s) => {
                    const isS = selectedStream === s;
                    return (
                      <button
                        key={s}
                        id={`stream-btn-${s.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => setSelectedStream(s)}
                        className={`p-3 rounded-xl border text-left text-sm font-semibold transition flex items-center justify-between ${
                          isS
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span className="truncate pr-2">{s}</span>
                        {isS && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* If Specializations exist */}
            {selectedCourse?.specializations && selectedCourse.specializations.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Subject Group / Track:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCourse.specializations.map((spec) => {
                    const isSpec = selectedStream === spec;
                    return (
                      <button
                        key={spec}
                        id={`spec-btn-${spec.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => setSelectedStream(spec)}
                        className={`p-3 rounded-xl border text-left text-sm font-semibold transition flex items-center justify-between ${
                          isSpec
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span className="truncate pr-2">{spec}</span>
                        {isSpec && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-between items-center border-t border-slate-100 pt-4">
              <button
                onClick={() => setActiveStep(2)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Back to Courses
              </button>
              <button
                id="stream-next-btn"
                onClick={() => {
                  if (hasYearOrSem) setActiveStep(4);
                  else finalizeSelection();
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition"
              >
                <span>{hasYearOrSem ? 'Next: Year & Semester' : 'Save & View Products'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* STEP 4: YEAR & SEMESTER */}
        {/* ==================================================================== */}
        {activeStep === 4 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                  Step 4: Academic Year / Semester
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Refine to get syllabus-mapped textbooks, lab manuals & PYQs
                </p>
              </div>
              <button
                onClick={() => setActiveStep(3)}
                className="text-xs text-blue-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Change Stream
              </button>
            </div>

            {/* Academic Years */}
            {selectedCourse?.years && selectedCourse.years.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Academic Year:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedCourse.years.map((y) => {
                    const isY = selectedYear === y;
                    return (
                      <button
                        key={y}
                        id={`year-btn-${y.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => setSelectedYear(y)}
                        className={`p-3 rounded-xl border text-sm font-semibold transition flex items-center justify-between ${
                          isY
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span>{y}</span>
                        {isY && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Semesters */}
            {selectedCourse?.semesters && selectedCourse.semesters.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Semester (Optional):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedCourse.semesters.map((sem) => {
                    const isSem = selectedSemester === sem;
                    return (
                      <button
                        key={sem}
                        id={`sem-btn-${sem.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => setSelectedSemester(sem)}
                        className={`p-3 rounded-xl border text-sm font-semibold transition flex items-center justify-between ${
                          isSem
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span>{sem}</span>
                        {isSem && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Summary preview card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Your Configured Academic Profile:
              </span>
              <p className="text-base font-bold text-slate-900">
                {formatAcademicProfileLabel({
                  stage: selectedStage,
                  courseOrClass: selectedCourse?.name,
                  board: selectedCourse?.availableBoards?.length ? selectedBoard : undefined,
                  streamOrSpecialization: selectedStream,
                  year: selectedYear,
                  semester: selectedSemester,
                })}
              </p>
            </div>

            <div className="mt-6 flex justify-between items-center border-t border-slate-100 pt-4">
              <button
                onClick={() => setActiveStep(3)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Back to Streams
              </button>
              <button
                id="finish-selection-btn"
                onClick={() => finalizeSelection()}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Save Profile & Explore My Class</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
