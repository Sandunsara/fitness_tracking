"use client";
import { useSearchParams } from "next/navigation";

export default function MealPlanPage() {
  const params = useSearchParams();
  const gender = params.get("gender");
  const bmi = parseFloat(params.get("bmi") || "0");

  let plan = "";

  if (bmi < 18.5) {
    plan =
      gender === "male"
        ? "High-calorie meals: rice, meat, nuts, milk, eggs."
        : "Healthy calorie surplus: avocados, dairy, fish, oats.";
  } else if (bmi < 25) {
    plan =
      gender === "male"
        ? "Balanced meals: chicken, vegetables, fruits, whole grains."
        : "Balanced meals: lean protein, veggies, fruit, yogurt.";
  } else if (bmi < 30) {
    plan =
      gender === "male"
        ? "Weight control: lean meats, leafy greens, low sugar."
        : "Weight control: salads, legumes, grilled fish, fruits.";
  } else {
    plan =
      gender === "male"
        ? "Low-calorie meals: vegetables, legumes, reduce fried food."
        : "Low-calorie meals: soups, salads, whole grains, avoid sweets.";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg text-center">
        <h2 className="text-2xl font-bold mb-6 text-green-600">
          Meal Plan for {gender} (BMI: {bmi})
        </h2>
        <p className="text-lg text-gray-700">{plan}</p>

        <a
          href="/"
          className="mt-6 inline-block px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          Back to BMI Calculator
        </a>
      </div>
    </div>
  );
}
