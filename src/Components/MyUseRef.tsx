import React, { useEffect } from "react";

export default function MyUseRef() {
  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const emailInputRef = React.useRef<HTMLInputElement>(null);

    const [error, setError] = React.useState<string | null>(null);

// console.log(nameInputRef.current); 

    useEffect(() => {
        nameInputRef.current?.focus();
    }, []);


    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

        if(!nameInputRef.current?.value || emailInputRef.current?.value === "") {
            setError("Please enter your name and email");
            return;
        }

        if(nameInputRef.current?.value.length < 3) {
            setError("Name must be at least 3 characters long");
            return;
        }

        if(!emailInputRef.current?.value.includes("@") || !emailInputRef.current?.value.includes(".com")) {
            setError("Please enter a valid email address");
            return;
        }

    console.log(nameInputRef.current?.value);
    setError(null);
  }


  return (
    <>
      <h1>MyUseRef</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name..."
          ref={nameInputRef}
        />

     <input
          type="text"
          placeholder="Enter your email..."
          ref={emailInputRef}
        />

<br />
        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
        {error && <p style={{ color: "red" , backgroundColor: "lightgray" }}>{error}</p>}
      </form>
    </>
  );
}
