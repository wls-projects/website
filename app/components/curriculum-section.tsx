"use client";

import { useState } from "react";

const courses = {
  "Grades 9–10": [["English (A)", "Physics (A)"], ["Mathematics (A)", "Chemistry (A)"], ["Biology (A)", "Amharic (A)"], ["ICT (A)", ""], ["Civics & Ethics (I)", "History (I)"], ["Geography (I)", "Economics (I)"], ["Health & Physical Ed. (I)", "Wolaitigna (I)"]],
  "Grades 11–12": [["English (A)", "Mathematics (A)"], ["Physics (A)", "Chemistry (A)"], ["Biology (A)", "ICT (A)"], ["Agriculture (I)", "Community Health Service (I)*"]],
};

const grades = [
  ["90–100", "Excellent"], ["85–89", "Very Good"], ["80–84", "Good"], ["75–79", "Satisfactory"], ["Below 75", "Failure"],
];

export default function CurriculumSection() {
  const [selectedGrade, setSelectedGrade] = useState<keyof typeof courses>("Grades 9–10");

  return (
    <section className="scroll-mt-6 border-y border-[#dedbd5] bg-white py-16 sm:py-24" id="curriculum">
      <div className="mx-auto w-[min(1180px,calc(100%-36px))] sm:w-[min(1180px,calc(100%-48px))]">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <div><p className="mb-4 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">Curriculum</p><h2 className="font-serif text-[clamp(34px,4vw,51px)] leading-[1.05] tracking-[-.047em]">What we learn<br />at Liqa.</h2></div>
          <div className="text-base leading-relaxed text-[#595856]"><p>We follow the Ethiopian national curriculum set by the Ministry of Education, with English as our medium of instruction.</p><p className="mt-4">Some subjects are Advanced (A) for students ready for a greater challenge, while Intermediate (I) subjects build a strong, steady foundation.</p></div>
        </div>

        <div className="mt-12 border-t border-[#dedbd5] pt-10 sm:mt-16">
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">Course guide</p><h3 className="font-serif text-3xl tracking-[-.04em] sm:text-4xl">Subjects by grade.</h3></div><div className="flex w-full border border-[#bcb7af] bg-white sm:w-auto">{(Object.keys(courses) as Array<keyof typeof courses>).map((grade) => <button key={grade} type="button" onClick={() => setSelectedGrade(grade)} className={`flex-1 px-4 py-3 text-[13px] font-bold transition-colors sm:flex-none ${selectedGrade === grade ? "bg-[#a91d28] text-white" : "text-[#1d1d1b] hover:bg-[#f4f2ee]"}`}>{grade}</button>)}</div></div>
          <div className="overflow-hidden border border-[#cfcac2]"><div className="flex items-center justify-between border-b border-[#cfcac2] bg-[#f7f6f3] px-5 py-4 sm:px-7"><h4 className="font-serif text-2xl tracking-tight">{selectedGrade}</h4><span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#a91d28]">{selectedGrade === "Grades 11–12" ? "Natural Science" : "Lower secondary"}</span></div><div className="grid grid-cols-2">{courses[selectedGrade].flatMap((row, index) => row.map((course, column) => <div key={`${course}-${index}-${column}`} className={`min-h-14 border-[#dedbd5] px-4 py-4 text-sm font-medium sm:px-7 ${column === 0 ? "border-r" : ""} ${index < courses[selectedGrade].length - 1 ? "border-b" : ""}`}>{course}</div>))}</div></div>
          {selectedGrade === "Grades 11–12" && <p className="mt-3 text-sm text-[#625f5a]">* Community Health Service is taught in Grade 11 only.</p>}
        </div>

        <div className="mt-12 grid gap-9 border-t border-[#dedbd5] pt-10 lg:mt-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><p className="mb-3 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">Assessment</p><h3 className="font-serif text-3xl leading-[1.05] tracking-[-.04em] sm:text-4xl">How grading works.</h3><p className="mt-5 text-sm leading-relaxed text-[#595856]">Each subject is marked out of 100 each term. A score of 75 is the passing mark, and we report grades out of 100 rather than converting them to a 4.0 scale.</p></div><div className="overflow-hidden border border-[#d7d3cc]"><div className="grid grid-cols-2 bg-[#078a46] px-5 py-3 text-sm font-bold text-white sm:px-7"><span>Mark (out of 100)</span><span>Descriptor</span></div>{grades.map(([mark, description]) => <div className="grid grid-cols-2 border-t border-[#d7d3cc] px-5 py-2.5 text-sm sm:px-7" key={mark}><span>{mark}</span><span>{description}</span></div>)}</div></div>
      </div>
    </section>
  );
}
