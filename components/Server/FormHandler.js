"use server";
export default async function CreateExpenses(prev, formData) {
  const category = formData.get("category");
  const Price = formData.get("Price");
  const date = formData.get("date");
  const time = formData.get("time");

  if (!category || !Price || !date || !time) {
    return { error: "All fields are required" };
  }

  return {
    message: { id: Date.now(), category, Price, date, time },
  };
}
