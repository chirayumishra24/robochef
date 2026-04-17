'use client';

import React, { createContext, useContext, useState } from 'react';

type Grade = 3 | 4;

interface GradeContextType {
  grade: Grade;
  setGrade: (g: Grade) => void;
}

const GradeContext = createContext<GradeContextType>({
  grade: 3,
  setGrade: () => {},
});

export function GradeProvider({ children }: { children: React.ReactNode }) {
  const [grade, setGrade] = useState<Grade>(3);
  return (
    <GradeContext.Provider value={{ grade, setGrade }}>
      {children}
    </GradeContext.Provider>
  );
}

export function useGrade() {
  return useContext(GradeContext);
}
