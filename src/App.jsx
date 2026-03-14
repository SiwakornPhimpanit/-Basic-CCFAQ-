import AccordionItem from "./AccordionItem";

function App() {
  return (
    <>
      <div className="global-container font-display h-full flex flex-col  items-center justify-start   bg-no-repeat bg-contain bg-top px-3  ">
        <div className=" accordion w-fit bg-white flex flex-col items-center justify-center gap-6 p-6 mt-40 rounded-lg max-w-150">
          <div className="title self-start flex gap-4 items-center">
            <h1 className="text-4xl font-bold">ChristenCodes FAQS</h1>
          </div>
          <AccordionItem
            question={"What is my GitHub?"}
            answer={"https://github.com/christencodes"}
          >
            <a className="underline" href="https://github.com/christencodes">
              Github
            </a>
          </AccordionItem>
          <AccordionItem question={"What is my LinkedIn?"}>
            <a
              className="underline"
              href="https://www.linkedin.com/in/christenallison/"
            >
              LinkedIn
            </a>
          </AccordionItem>
          <AccordionItem question={"How old are you?"}>
            <p>I'm 34 years old</p>
          </AccordionItem>
          <AccordionItem question={"Where are you from?"}>
            <p>Texas</p>
          </AccordionItem>
          <AccordionItem question={"What is your tech stack?"}>
            <ol>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>TailwindCSS</li>
              <li>React</li>
            </ol>
          </AccordionItem>
          <AccordionItem question={"What courses do you use?"}>
            <ul>
              <li>
                <a
                  className="underline"
                  href="https://www.udemy.com/course/the-complete-javascript-course/"
                >
                  Javascript
                </a>
              </li>
              <li>
                <a
                  className="underline"
                  href="https://www.udemy.com/course/the-complete-javascript-course/TailwindCss"
                >
                  TailwindCSS
                </a>
              </li>
              <li>
                <a
                  className="underline"
                  href="https://www.udemy.com/course/the-complete-javascript-course/"
                >
                  React
                </a>
              </li>
            </ul>
          </AccordionItem>
          <AccordionItem question={"What resources do you use?"}>
            <ol>
              <li>Claude</li>
              <li>Google</li>
              <li>Sweets</li>
              <li>Caffeine</li>
              <li>Gemini</li>
            </ol>
          </AccordionItem>
          <AccordionItem question={"What is your end goal?"}>
            <ul>
              <li>Beach House</li>
              <li>Chickens</li>
              <li>Some Cows</li>
              <li>Nice Car</li>
              <li>Fast Internet</li>
              <li>Healthy Food</li>
              <li>Garden</li>
              <li>Become a web developer</li>
            </ul>
          </AccordionItem>
          <AccordionItem question={"Revenue from streaming"}>
            <img
              src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjZlbnhuOXViM3cydnhvNTFrMXFzdWVjNm4zdmZvNGhtZm5nZ3lidyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/yIxNOXEMpqkqA/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"System Specs?"}>
            <ul>
              <li>GPU : RTX 3080</li>
              <li>CPU : Ryzen 9 5900X</li>
              <li>RAM : 32GB</li>
            </ul>
            <br />
            <img
              src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMW9jMTZmYjdxcmE3NTI4eXl3bWI5bmxqY2VsemMyZTE2bDhqazF3YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Rpl1sod1vCXK0L2SUN/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"How do you stay motivated"}>
            <p>I'm not motivated. I'm broke</p>
            <br />
            <img
              className="h-75"
              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHViZDlpMzR0NWR4eTZucnB6NW00cDkwdjMzNDZqbTd0eW4yb2I2dCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Km2YiI2mzRKgw/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"Are you applying to jobs?"}>
            <p>Yes</p>
            <img
              className="h-75"
              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmZmaTduOXYwOHRxMnkwempuanZ5YWZxMjFiNW14bnBnZzFrcnl5diZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8Wub2WCMscABvWt3DP/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"What type of job are you looking for?"}>
            <p>One that pays monies</p>
            <br />
            <img
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2xwa3VqaGloNnprZXlud21tZnYwdG5hb3Y0dzBubXB0ZDMyc2c2eSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MFsqcBSoOKPbjtmvWz/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"What is the grandaddy project?"}>
            <p>Apartment Management App</p>
            <br />
            <p>
              Full-featured Apartment Management Web Application to demonstrate
              my proficiency in React, state management, data modeling, and
              moderl full-stack development patterns
            </p>
          </AccordionItem>
          <AccordionItem question={"When did you start?"}>
            <p>Check my Github</p>
          </AccordionItem>
          <AccordionItem question={"How do I start?"}>
            <ul>
              <li>Take a small step</li>
              <li>Fail</li>
              <li>Take some more steps until you don't fail as often</li>
              <li>Cash out</li>
            </ul>
            <br />
            <img
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2JjcnB4OW5yajhtNG5wdXlkdmw1c2l3cGozcnh5czVkeGNsY2hnZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/EoTOxqACFRfGvdM81A/giphy.gif"
              alt=""
            />
          </AccordionItem>
          <AccordionItem question={"What are some resources to start?"}>
            <ul>
              <li>
                <a href="https://www.freecodecamp.org">FreeCodeCamp</a>
              </li>
              <li>
                <a href="https://www.frontendmentor.io/">Frontend Mentor</a>
              </li>
              <li>
                <a href="www.google.com">Google</a>
              </li>
              <li>
                <a href="https://gemini.google.com">Gemini</a>
              </li>
              <li>
                <a href="https://claude.com">Claude</a>
              </li>
              <li>
                <a href="https://www.youtube.com/@BroCodez">BroCodez</a>
              </li>
              <li>
                <a href="https://developer.mozilla.org/en-US/">MDN</a>
              </li>
              <li>
                <a href="https://www.theodinproject.com">The Odin Project</a>
              </li>
            </ul>
          </AccordionItem>
          <AccordionItem question={"What do I think about AI?"}>
            <p>
              When used properly, AI is a great tool. However, over reliance on
              LLMs has the potential to becom an impediment when acquring skill
              srelated to problem solving.
            </p>
          </AccordionItem>
          <AccordionItem question={"How do I learn?"}>
            <ul>
              <li>Learn theoretical concept</li>
              <li>Apply theory to several projects</li>
              <li>Repeat to reinforce</li>
              <li>Ask Ai for exercises to enforce</li>
            </ul>
            <br />
            <a
              className="underline"
              href="https://youtube.com/shorts/T4zLA8KRwxY?si=fJO5bk3aWccDPTy9"
            >
              Repetition is the Father of Learning
            </a>
          </AccordionItem>
          <AccordionItem question={"What do I do when I get stuck?"}>
            <ul>
              <li>Put more Reps In</li>
              <li>Fail until you get it right</li>
              <li>
                <a
                  className="underline"
                  href="https://youtube.com/shorts/T4zLA8KRwxY?si=4bEQ5QFuqJOtTV3F"
                >
                  Watch This
                </a>
              </li>
            </ul>
          </AccordionItem>
          <AccordionItem question={"Do you have a portfolio?"}>
            <p>No, but this is the closest thing I have to one.</p>
            <br />
            <a
              className="underline"
              href="https://www.frontendmentor.io/profile/christencodes?tab=solutions"
            >
              Projects.
            </a>
          </AccordionItem>
          <AccordionItem question={"How many hours do you code daily?"}>
            <p>I aim for 4 hours, but it's usually 3 or more</p>
          </AccordionItem>
          <AccordionItem question={"Do you freelance?"}>
            <p>No, I don't want to right now.</p>
          </AccordionItem>
          <AccordionItem question={"Can we collaborate"}>
            <img
              className="h-75"
              src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExbXh1YWx0cDdxeGU5dmR3ZGVidG1pZWpiZzVwbnFmbDJsenYwbjZjeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fXnRObM8Q0RkOmR5nf/giphy.gif"
              alt=""
            />
          </AccordionItem>
        </div>
      </div>
    </>
  );
}

export default App;
