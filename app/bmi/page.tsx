"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function BMICalculator() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Preserve previous values if coming back from Meal Plan
   // Preserve previous values if coming back from Meal Plan
  const [gender, setGender] = useState(searchParams.get("gender") || "male");
  const [age, setAge] = useState(Number(searchParams.get("age")) || 0);
  const [height, setHeight] = useState(Number(searchParams.get("height")) || 0);
  const [weight, setWeight] = useState(Number(searchParams.get("weight")) || 0);

  const [bmi, setBmi] = useState<number>(0);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("text-gray-400");

  useEffect(() => {
    // if any invalid -> reset BMI
    if (!height || !weight || !age || height <= 0 || weight <= 0 || age <= 0 || isNaN(height) || isNaN(weight) || isNaN(age)) {
      setBmi(0);
      setStatus("");
      setColor("text-gray-400");
      return;
    }

    const h = height / 100;
    const bmiValue = Number((weight / (h * h)).toFixed(1));
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setColor("text-blue-400");
    } else if (bmiValue < 25) {
      setStatus("Normal weight");
      setColor("text-green-500");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
      setColor("text-yellow-400");
    } else {
      setStatus("Obese");
      setColor("text-red-500");
    }
  }, [height, weight, age, gender]);

  const getArrowRotation = () => {
    if (!bmi || bmi === 0) return -90; // neutral position
    const angle = (bmi / 40) * 180 - 90;
    return Math.min(Math.max(angle, -90), 90);
  };

  const goToMealPlan = () => {
    if (!bmi || bmi === 0) return;
    const params = new URLSearchParams({
      bmi: bmi.toString(),
      gender,
      age: age.toString(),
      height: height.toString(),
      weight: weight.toString(),
      status,
    });
    router.push(`/meal-plan?${params.toString()}`);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-6">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold mb-2 text-green-600">BMI Calculator</h2>
          <p className="text-gray-600 mb-6">
            Calculate your Body Mass Index and get personalized meal recommendations
          </p>

          <div className="text-center">
            {/* Gauge */}
            <div className={`relative w-48 h-24 mx-auto ${color}`}>
              <div className="w-48 h-24 rounded-t-full border-8 border-b-0 border-current"></div>
              <div
                className="absolute bottom-0 left-1/2 w-1 h-24 bg-gray-700 origin-bottom"
                style={{ transform: `rotate(${getArrowRotation()}deg)` }}
              ></div>
            </div>

            <p className="text-3xl font-bold mt-6">BMI: {bmi}</p>
            <p className="text-lg text-gray-700">{status}</p>
            <p className="text-sm text-gray-500 capitalize">{gender}</p>

            <button
              onClick={goToMealPlan}
              className="mt-6 px-6 py-3 bg-green-500 text-white rounded-xl shadow hover:bg-green-600"
            >
              Get Personalized Meal Plan
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - Controls */}
        <div className="flex flex-col justify-center">
          {/* Gender */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-left">Gender</label>
            <div className="flex gap-4">
              {["male", "female"].map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`px-6 py-3 rounded-xl font-medium shadow ${
                    gender === g
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {g[0].toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Age */}
          <div className="mb-6 text-left">
            <label className="block mb-2 font-medium">Age: {age} years</label>
            <input
              type="range"
              min="0"
              max="80"
              step="1"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Height */}
          <div className="mb-6 text-left">
            <label className="block mb-2 font-medium">Height: {height} cm</label>
            <input
              type="range"
              min="0"
              max="220"
              step="1"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Weight */}
          <div className="mb-6 text-left">
            <label className="block mb-2 font-medium">Weight: {weight} kg</label>
            <input
              type="range"
              min="0"
              max="200"
              step="1"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
