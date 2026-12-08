
export function validateDueDate(date: string): string {
  if (!date.trim()) {
    return "Please select a due date.";
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!datePattern.test(date)) {
    return "Please use YYYY-MM-DD format.";
  }

  const [year, month, day] = date.split("-").map(Number);

  const selectedDate = new Date(year, month - 1, day);

  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return "Please enter a valid date.";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return "Due date cannot be in the past.";
  }

  return "";
}
