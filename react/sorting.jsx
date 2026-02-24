// useMemo recalculates the sorted array only when `notes` changes.
// This prevents unnecessary sorting work on every render.
const sortedNotes = useMemo(() => {
  // Clone the array to avoid mutating React state (sort mutates arrays).
  return [...notes].sort((a, b) =>
    // localeCompare provides reliable alphabetical sorting (case-insensitive here)
    a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
  );
}, [notes]);
