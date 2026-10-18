    
import { useState } from "react";
import "./MyUseState.css";

type Student = {
  name: string;
  age: number;
  isEnrolled: boolean;
};

export default function MyUseState() {
  // 1. Primitive state: number
  const [counter, setCounter] = useState<number>(0);

  // 2. Primitive state: boolean
  const [isLiked, setIsLiked] = useState<boolean>(false);

  // 3. Object state
  const [student, setStudent] = useState<Student>({
    name: "Mohammed",
    age: 22,
    isEnrolled: true,
  });

  // 4. Controlled input state
  const [newName, setNewName] = useState<string>("");

  // 5. Array state
  const [skills, setSkills] = useState<string[]>([
    "C#",
    "ASP.NET Core",
    "React",
  ]);

  // Functional updater: increment
  function incrementCounter() {
    setCounter(prev => prev + 1);
  }

  // Multiple updates: functional updaters are processed in sequence
  function incrementTwice() {
    setCounter(prev => prev + 1);
    setCounter(prev => prev + 1);
  }

  // Toggle boolean state
  function toggleLike() {
    setIsLiked(prev => !prev);
  }

  // Update object state immutably
  function increaseAge() {
    setStudent(prev => ({
      ...prev,
      age: prev.age + 1,
    }));
  }

  // Update a property without losing other properties
  function toggleEnrollment() {
    setStudent(prev => ({
      ...prev,
      isEnrolled: !prev.isEnrolled,
    }));
  }

  // Update array state immutably
  function addSkill() {
    const skill = newName.trim();

    if (!skill) return;

    setSkills(prev => [...prev, skill]);
    setNewName("");
  }

  function removeSkill(skillToRemove: string) {
    setSkills(prev =>
      prev.filter(skill => skill !== skillToRemove)
    );
  }

  return (
    <main>
      <h1>useState Hook </h1>

      {/* Counter */}
      <section>
        <h2>1. Counter</h2>
        <p>Count: {counter}</p>

        <button onClick={incrementCounter}>
          Increment
        </button>

        <button onClick={incrementTwice}>
          Increment Twice
        </button>

        <button onClick={() => setCounter(0)}>
          Reset
        </button>
      </section>

      <hr />

      {/* Boolean */}
      <section>
        <h2>2. Boolean State</h2>

        <button onClick={toggleLike}>
          {isLiked ? "❤️ Liked" : "🤍 Like"}
        </button>
      </section>

      <hr />

      {/* Object */}
      <section>
        <h2>3. Object State</h2>

        <p>Name: {student.name}</p>
        <p>Age: {student.age}</p>
        <p>
          Enrollment: {student.isEnrolled ? "Enrolled" : "Not enrolled"}
        </p>

        <button onClick={increaseAge}>
          Increase Age
        </button>

        <button onClick={toggleEnrollment}>
          Toggle Enrollment
        </button>
      </section>

      <hr />

      {/* Controlled input */}
      <section>
        <h2>4. Controlled Input</h2>

        <input
          value={newName}
          onChange={event => setNewName(event.target.value)}
          placeholder="Enter a skill"
        />

        <button onClick={addSkill}>
          Add Skill
        </button>

        <p>Typing updates React state: {newName}</p>
      </section>

      <hr />

      {/* Array */}
      <section>
        <h2>5. Array State</h2>

        {skills.length === 0 ? (
          <p>No skills added yet.</p>
        ) : (
          <ul>
            {skills.map(skill => (
              <li key={skill}>
                {skill}
                {" "}
                <button onClick={() => removeSkill(skill)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
