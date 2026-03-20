import React from "react";

export default function App() {
  const workouts = {
    push: {
      45: [
        "Bench Press – 4 x 6-8 (~10 min)",
        "Incline Dumbbell Press – 3 x 8-10 (~8 min)",
        "Shoulder Press – 3 x 8-10 (~7 min)",
        "Lateral Raises – 3 x 12-15 (~6 min)",
        "Tricep Pushdowns – 3 x 10-12 (~6 min)"
      ],
      60: [
        "Bench Press – 4 x 6-8 (~10 min)",
        "Incline Dumbbell Press – 4 x 8-10 (~10 min)",
        "Shoulder Press – 3 x 8-10 (~8 min)",
        "Cable Fly – 3 x 12-15 (~7 min)",
        "Lateral Raises – 3 x 12-15 (~7 min)",
        "Tricep Pushdowns – 3 x 10-12 (~6 min)"
      ],
      75: [
        "Bench Press – 4 x 6-8 (~10 min)",
        "Incline Dumbbell Press – 4 x 8-10 (~10 min)",
        "Machine Chest Press – 3 x 10-12 (~8 min)",
        "Shoulder Press – 4 x 8-10 (~10 min)",
        "Lateral Raises – 4 x 12-15 (~8 min)",
        "Cable Fly – 3 x 12-15 (~7 min)",
        "Tricep Pushdowns – 3 x 10-12 (~6 min)"
      ]
    },
    pull: {
      45: [
        "Lat Pulldown – 4 x 8-10 (~10 min)",
        "Seated Cable Row – 3 x 8-10 (~8 min)",
        "Chest Supported Row – 3 x 10 (~7 min)",
        "Face Pulls – 3 x 12-15 (~6 min)",
        "EZ Bar Curl – 3 x 10-12 (~6 min)"
      ],
      60: [
        "Pull-Ups – 3 x 6-10 (~8 min)",
        "Lat Pulldown – 4 x 8-10 (~10 min)",
        "Seated Cable Row – 4 x 8-10 (~10 min)",
        "Face Pulls – 3 x 12-15 (~7 min)",
        "EZ Bar Curl – 3 x 10-12 (~6 min)",
        "Hammer Curl – 2 x 12 (~5 min)"
      ],
      75: [
        "Pull-Ups – 4 x 6-10 (~10 min)",
        "Lat Pulldown – 4 x 8-10 (~10 min)",
        "Barbell Row – 4 x 8-10 (~10 min)",
        "Seated Cable Row – 3 x 10 (~8 min)",
        "Face Pulls – 3 x 12-15 (~7 min)",
        "EZ Bar Curl – 3 x 10-12 (~6 min)",
        "Hammer Curl – 3 x 12 (~6 min)"
      ]
    },
    legs: {
      45: [
        "Squat or Leg Press – 4 x 6-8 (~10 min)",
        "Romanian Deadlift – 3 x 8-10 (~8 min)",
        "Leg Extension – 3 x 12 (~6 min)",
        "Leg Curl – 3 x 12 (~6 min)",
        "Calf Raises – 3 x 15 (~5 min)"
      ],
      60: [
        "Squat or Leg Press – 4 x 6-8 (~10 min)",
        "Romanian Deadlift – 4 x 8-10 (~10 min)",
        "Walking Lunges – 3 x 10 each leg (~8 min)",
        "Leg Extension – 3 x 12 (~6 min)",
        "Leg Curl – 3 x 12 (~6 min)",
        "Calf Raises – 4 x 15 (~6 min)"
      ],
      75: [
        "Squat or Leg Press – 4 x 6-8 (~10 min)",
        "Romanian Deadlift – 4 x 8-10 (~10 min)",
        "Walking Lunges – 3 x 10 each leg (~8 min)",
        "Hack Squat – 3 x 10 (~8 min)",
        "Leg Extension – 3 x 12-15 (~7 min)",
        "Leg Curl – 3 x 12-15 (~7 min)",
        "Calf Raises – 4 x 15-20 (~7 min)"
      ]
    }
  };

  const [day, setDay] = React.useState("push");
  const [time, setTime] = React.useState(45);

  return (
    <div style={{ padding: "20px", fontFamily: "Impact", color: "black" }}>
      <h1 style={{ fontFamily: "Impact, sans-serif" }}>Workout Generator</h1>

      <h2 style={{ fontFamily: "Impact, sans-serif" }}>Select Workout Type</h2>
      <button onClick={() => setDay("push")}>Push</button>
      <button onClick={() => setDay("pull")}>Pull</button>
      <button onClick={() => setDay("legs")}>Legs</button>

      <h2 style={{ fontFamily: "Impact, sans-serif" }}>Select Time</h2>
      <button onClick={() => setTime(45)}>45 min</button>
      <button onClick={() => setTime(60)}>60 min</button>
      <button onClick={() => setTime(75)}>75 min</button>

      <h2 style={{ fontFamily: "Impact, sans-serif" }}>{day.toUpperCase()} DAY - {time} MINUTES</h2>
      <p>Rest: 60–90 seconds between sets</p>

      <ul>
        {workouts[day][time].map((exercise, index) => (
          <li key={index}>{exercise}</li>
        ))}
      </ul>
    </div>
  );
}
