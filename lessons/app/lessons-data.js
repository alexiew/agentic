window.LESSONS_DATA = [
  {
    "number": 1,
    "slug": "state",
    "fileName": "001-state.md",
    "title": "State",
    "previousQuiz": [],
    "coreIdeaHtml": "<p>State is what a system is holding right now.</p>\n<p>If something can change over time, there is state. If nothing can change, there is no state to manage.</p>\n<p>State can be simple:</p>\n<ul><li>a counter</li><li>a toggle</li><li>a selected item</li></ul>\n<p>Or larger:</p>\n<ul><li>a user session</li><li>a draft document</li><li>a tender review queue</li><li>a project configuration</li></ul>\n<p>The important part is not size. The important part is that the system is carrying something forward from one moment to the next.</p>",
    "whyItMattersHtml": "<p>A lot of software confusion comes from not knowing what the system is currently holding, what changed it, and what is supposed to happen next.</p>\n<p>If you can’t see the state clearly, you can’t reason clearly.</p>\n<p>That matters even more with coding agents. If you ask an agent to build a tool without being clear about what the system remembers, it will often produce code that looks busy but has a weak internal model.</p>",
    "inPracticeHtml": "<p>Examples of state:</p>\n<ul><li>a form that remembers typed input</li><li>a review queue that tracks shortlisted vs discarded tenders</li><li>a chatbot that carries conversation history</li><li>a deployment tool that remembers the current environment</li></ul>\n<p>Questions that reveal state:</p>\n<ul><li>What is the system holding right now?</li><li>What changes that state?</li><li>What happens if the state is wrong?</li><li>What should survive a refresh or restart?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/001-state-counter.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>click the controls</li><li>change the system state</li><li>observe how the behavior changes</li><li>reset and try again</li></ul>\n<p>What to notice:</p>\n<ul><li>the same system behaves differently depending on current state</li><li>actions matter because they change what the system is holding</li><li>once state is visible, behavior becomes easier to predict</li></ul>",
    "promptYourAgent": "I want to understand the state model of this feature before we build it.\nPlease describe:\n1. what state the system needs to hold,\n2. what changes that state,\n3. which state should be temporary,\n4. which state should persist,\n5. and what can go wrong if the state becomes inconsistent.\nDo not write implementation code yet. Start with the system model.",
    "addToInstructions": "Before implementing a feature, identify what state the system must hold, what changes it, and what should persist.",
    "quickCheck": [
      {
        "prompt": "What is state?",
        "options": [
          {
            "id": "A",
            "text": "Any line of code",
            "correct": false
          },
          {
            "id": "B",
            "text": "What a system is holding right now",
            "correct": true
          },
          {
            "id": "C",
            "text": "A bug in memory",
            "correct": false
          },
          {
            "id": "D",
            "text": "A visual design choice",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Which of these is an example of state?",
        "options": [
          {
            "id": "A",
            "text": "A button color in a design screenshot",
            "correct": false
          },
          {
            "id": "B",
            "text": "A saved shortlist of tenders",
            "correct": true
          },
          {
            "id": "C",
            "text": "A variable name choice only",
            "correct": false
          },
          {
            "id": "D",
            "text": "A code comment",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow’s concept is <strong>Abstraction</strong>. If state is what the system is holding, abstraction is how we make that complexity thinkable.</p>"
  },
  {
    "number": 2,
    "slug": "abstraction",
    "fileName": "002-abstraction.md",
    "title": "Abstraction",
    "previousQuiz": [
      {
        "prompt": "In software, state is best described as:",
        "options": [
          {
            "id": "A",
            "text": "The color of a UI element",
            "correct": false
          },
          {
            "id": "B",
            "text": "What the system is holding right now",
            "correct": true
          },
          {
            "id": "C",
            "text": "A set of comments in the code",
            "correct": false
          },
          {
            "id": "D",
            "text": "A deployment log",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does state matter?",
        "options": [
          {
            "id": "A",
            "text": "Because systems with state are automatically better",
            "correct": false
          },
          {
            "id": "B",
            "text": "Because state makes code shorter",
            "correct": false
          },
          {
            "id": "C",
            "text": "Because behavior depends on what the system is currently holding",
            "correct": true
          },
          {
            "id": "D",
            "text": "Because state replaces architecture",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Which of these is a state question?",
        "options": [
          {
            "id": "A",
            "text": "What font should we use?",
            "correct": false
          },
          {
            "id": "B",
            "text": "What is the system remembering right now?",
            "correct": true
          },
          {
            "id": "C",
            "text": "Which keyboard shortcut is fastest?",
            "correct": false
          },
          {
            "id": "D",
            "text": "What color should the button be?",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Abstraction is how we compress detail into something we can think with.</p>\n<p>A good abstraction does not remove reality. It hides unnecessary detail so the important structure becomes easier to see.</p>\n<p>Without abstraction, every system becomes a wall of particulars. With abstraction, you can hold the right shape of the problem in your head.</p>",
    "whyItMattersHtml": "<p>You cannot build useful software by staring at raw complexity forever.</p>\n<p>At some point, you need handles:</p>\n<ul><li>“this is the state layer”</li><li>“this is the validation step”</li><li>“this is the persistence boundary”</li><li>“this is the agent contract”</li></ul>\n<p>That is abstraction.</p>\n<p>Coding agents especially need good abstractions around them. If your problem is still a messy pile of detail, the agent will produce a messy pile of code.</p>",
    "inPracticeHtml": "<p>Examples of abstraction:</p>\n<ul><li>calling something a “queue” instead of reciting every row in it</li><li>thinking of a feature as “input → transform → save” instead of 40 small operations</li><li>naming a module <code>validation</code> instead of repeating every rule everywhere</li></ul>\n<p>Questions that reveal abstraction quality:</p>\n<ul><li>What detail matters here?</li><li>What detail is noise at this layer?</li><li>Is this concept helping me think more clearly, or hiding too much?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/002-abstraction-shipping.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>move between different abstraction levels</li><li>compare a raw description with a cleaner model</li><li>see which version helps you reason better</li></ul>\n<p>What to notice:</p>\n<ul><li>abstraction is not vagueness</li><li>a better abstraction makes systems easier to understand and direct</li><li>the wrong abstraction hides what actually matters</li></ul>",
    "promptYourAgent": "Before writing code, help me abstract this problem at the right level.\nDescribe it in terms of:\n1. the main system parts,\n2. the key transformations,\n3. the boundaries between parts,\n4. and the level of detail we can safely ignore for now.\nDo not jump into implementation yet.",
    "addToInstructions": "When planning a solution, first describe the system at the right abstraction level before proposing code.",
    "quickCheck": [
      {
        "prompt": "What is abstraction for?",
        "options": [
          {
            "id": "A",
            "text": "Making things sound more advanced",
            "correct": false
          },
          {
            "id": "B",
            "text": "Compressing detail into something you can reason with",
            "correct": true
          },
          {
            "id": "C",
            "text": "Hiding all complexity permanently",
            "correct": false
          },
          {
            "id": "D",
            "text": "Avoiding system design",
            "correct": false
          }
        ]
      },
      {
        "prompt": "A bad abstraction usually:",
        "options": [
          {
            "id": "A",
            "text": "helps you see structure clearly",
            "correct": false
          },
          {
            "id": "B",
            "text": "preserves the right level of detail",
            "correct": false
          },
          {
            "id": "C",
            "text": "hides what actually matters",
            "correct": true
          },
          {
            "id": "D",
            "text": "improves debugging automatically",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow is <strong>Functions and Transformations</strong>. Abstraction helps you see the shape of the system. Functions help you express what the system does.</p>"
  },
  {
    "number": 3,
    "slug": "functions",
    "fileName": "003-functions.md",
    "title": "Functions and Transformations",
    "previousQuiz": [
      {
        "prompt": "Abstraction is mainly about:",
        "options": [
          {
            "id": "A",
            "text": "avoiding code completely",
            "correct": false
          },
          {
            "id": "B",
            "text": "compressing detail into something you can think with",
            "correct": true
          },
          {
            "id": "C",
            "text": "making software more poetic",
            "correct": false
          },
          {
            "id": "D",
            "text": "removing all boundaries",
            "correct": false
          }
        ]
      },
      {
        "prompt": "A good abstraction should:",
        "options": [
          {
            "id": "A",
            "text": "hide what matters most",
            "correct": false
          },
          {
            "id": "B",
            "text": "make systems harder to inspect",
            "correct": false
          },
          {
            "id": "C",
            "text": "help you reason at the right level",
            "correct": true
          },
          {
            "id": "D",
            "text": "replace testing",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A function is a named operation that turns some input into some output.</p>\n<p>A transformation is the change that happens between those two.</p>\n<p>This matters because software is full of transformations:</p>\n<ul><li>raw data becomes structured data</li><li>structured data becomes validated data</li><li>validated data becomes saved data</li><li>user input becomes system state</li></ul>\n<p>Functions give those transformations a clean shape.</p>",
    "whyItMattersHtml": "<p>If you can describe a piece of software as a transformation, it becomes easier to:</p>\n<ul><li>test</li><li>replace</li><li>compose</li><li>debug</li><li>hand to an agent</li></ul>\n<p>Coding agents do much better when work is framed as a clear transformation instead of a vague “handle this somehow” request.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>parse a row into a record</li><li>score a tender for relevance</li><li>validate an input object</li><li>convert raw form fields into a saved model</li></ul>\n<p>Useful questions:</p>\n<ul><li>What is the input here?</li><li>What is the output?</li><li>What should stay unchanged?</li><li>Is this really one transformation, or several glued together?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/003-functions-transformations.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>run the same input through two different functions</li><li>compare clean transformation vs mixed behavior</li><li>change the input and predict the output</li></ul>\n<p>What to notice:</p>\n<ul><li>the cleaner the transformation, the easier the system is to reason about</li><li>when too many things happen at once, the function becomes harder to trust</li></ul>",
    "promptYourAgent": "Take this feature idea and express it as a set of transformations.\nFor each transformation, tell me:\n1. input,\n2. output,\n3. what changes,\n4. and whether it should stay pure or perform side effects.\nKeep the answer architectural, not implementation-heavy.",
    "addToInstructions": "Prefer expressing logic as clear transformations with explicit inputs and outputs before adding side effects.",
    "quickCheck": [
      {
        "prompt": "A function is most useful when:",
        "options": [
          {
            "id": "A",
            "text": "it hides every detail automatically",
            "correct": false
          },
          {
            "id": "B",
            "text": "it performs a clear transformation",
            "correct": true
          },
          {
            "id": "C",
            "text": "it modifies as many things as possible",
            "correct": false
          },
          {
            "id": "D",
            "text": "it avoids naming inputs and outputs",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Which is the better transformation question?",
        "options": [
          {
            "id": "A",
            "text": "“Can you just handle this?”",
            "correct": false
          },
          {
            "id": "B",
            "text": "“What goes in, what comes out, and what changes?”",
            "correct": true
          },
          {
            "id": "C",
            "text": "“Can you make it more magical?”",
            "correct": false
          },
          {
            "id": "D",
            "text": "“Can you hide all the steps?”",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow is <strong>Side Effects</strong>. Functions help us describe transformations. Side effects show where those transformations touch the outside world.</p>"
  },
  {
    "number": 4,
    "slug": "side-effects",
    "fileName": "004-side-effects.md",
    "title": "Side Effects",
    "previousQuiz": [
      {
        "prompt": "A transformation is:",
        "options": [
          {
            "id": "A",
            "text": "a random code shortcut",
            "correct": false
          },
          {
            "id": "B",
            "text": "the change from input to output",
            "correct": true
          },
          {
            "id": "C",
            "text": "a database schema only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a styling decision",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are clear transformations useful?",
        "options": [
          {
            "id": "A",
            "text": "because they remove the need for debugging",
            "correct": false
          },
          {
            "id": "B",
            "text": "because they are easier to test, compose, and inspect",
            "correct": true
          },
          {
            "id": "C",
            "text": "because they guarantee correct architecture",
            "correct": false
          },
          {
            "id": "D",
            "text": "because they replace state",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A side effect is when code changes something outside the function’s local calculation.</p>\n<p>Examples:</p>\n<ul><li>saving to a database</li><li>writing to a file</li><li>sending a network request</li><li>changing shared state</li><li>printing logs</li></ul>\n<p>Pure transformation changes data. A side effect changes the world around the code.</p>",
    "whyItMattersHtml": "<p>Side effects are where software becomes real. They are also where many systems become messy.</p>\n<p>If transformations and side effects are mixed together carelessly, debugging gets harder and agent-generated code drifts faster.</p>",
    "inPracticeHtml": "<p>Examples of side effects:</p>\n<ul><li>saving shortlisted tenders</li><li>sending a message to a user</li><li>modifying a settings file</li><li>updating a remote API</li></ul>\n<p>Useful questions:</p>\n<ul><li>What is this function changing outside itself?</li><li>Should that change happen here or later?</li><li>Can the transformation happen first and the side effect later?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/004-side-effects-toggle.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>compare a pure transformation with a version that also changes outside state</li><li>trigger both versions</li><li>observe what becomes harder to predict</li></ul>\n<p>What to notice:</p>\n<ul><li>side effects are necessary, but they should be visible</li><li>hidden side effects make code harder to trust</li></ul>",
    "promptYourAgent": "Review this feature design and separate pure transformations from side effects.\nShow me:\n1. which steps are pure,\n2. which steps touch outside systems,\n3. where the side effects should happen,\n4. and what risks come from mixing them too early.",
    "addToInstructions": "Keep pure transformations separate from side effects whenever possible, and make side effects explicit.",
    "quickCheck": [
      {
        "prompt": "Which of these is a side effect?",
        "options": [
          {
            "id": "A",
            "text": "converting a string to lowercase",
            "correct": false
          },
          {
            "id": "B",
            "text": "filtering a list",
            "correct": false
          },
          {
            "id": "C",
            "text": "writing a row into a database",
            "correct": true
          },
          {
            "id": "D",
            "text": "renaming a variable",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are hidden side effects dangerous?",
        "options": [
          {
            "id": "A",
            "text": "They make systems harder to reason about",
            "correct": true
          },
          {
            "id": "B",
            "text": "They make code shorter",
            "correct": false
          },
          {
            "id": "C",
            "text": "They remove the need for observability",
            "correct": false
          },
          {
            "id": "D",
            "text": "They improve reliability",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow is <strong>Pipelines</strong>. Once you can separate transformations from side effects, the next step is arranging them into clear stages.</p>"
  },
  {
    "number": 5,
    "slug": "pipelines",
    "fileName": "005-pipelines.md",
    "title": "Pipelines",
    "previousQuiz": [
      {
        "prompt": "A side effect is:",
        "options": [
          {
            "id": "A",
            "text": "any variable name",
            "correct": false
          },
          {
            "id": "B",
            "text": "a change outside the local calculation",
            "correct": true
          },
          {
            "id": "C",
            "text": "a UI color choice",
            "correct": false
          },
          {
            "id": "D",
            "text": "an abstract concept with no behavior",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why should side effects be explicit?",
        "options": [
          {
            "id": "A",
            "text": "because hidden side effects make systems harder to predict",
            "correct": true
          },
          {
            "id": "B",
            "text": "because side effects should never exist",
            "correct": false
          },
          {
            "id": "C",
            "text": "because all code must be pure",
            "correct": false
          },
          {
            "id": "D",
            "text": "because agents can infer them perfectly",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A pipeline is a sequence of stages where work moves step by step through a system.</p>\n<p>Instead of thinking:</p>\n<ul><li>“the app somehow does the thing”</li></ul>\n<p>we think:</p>\n<ul><li>input</li><li>parse</li><li>validate</li><li>transform</li><li>save</li><li>display</li></ul>\n<p>That staged shape is a pipeline.</p>",
    "whyItMattersHtml": "<p>Pipelines make systems easier to:</p>\n<ul><li>understand</li><li>inspect</li><li>debug</li><li>explain to an agent</li><li>improve one stage at a time</li></ul>\n<p>A lot of “messy software” is really just software with a hidden or broken pipeline.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>scrape → normalize → filter → persist</li><li>prompt → generate → review → revise</li><li>user input → validate → save → notify</li></ul>\n<p>Useful questions:</p>\n<ul><li>What are the stages?</li><li>Which stage is currently broken?</li><li>What should happen before persistence?</li><li>Which stage should an agent build first?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/005-pipeline-stages.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>step through the pipeline</li><li>break one stage on purpose</li><li>observe what downstream stages inherit</li></ul>\n<p>What to notice:</p>\n<ul><li>later stages depend on earlier correctness</li><li>a visible pipeline makes debugging much faster</li></ul>",
    "promptYourAgent": "Map this feature as a pipeline.\nBreak it into stages and tell me for each stage:\n1. input,\n2. output,\n3. whether it should be pure or side-effecting,\n4. and what must be true before the next stage runs.",
    "addToInstructions": "When designing or implementing a feature, first express it as a pipeline of stages before writing code.",
    "quickCheck": [
      {
        "prompt": "A pipeline is:",
        "options": [
          {
            "id": "A",
            "text": "a sequence of stages in a system",
            "correct": true
          },
          {
            "id": "B",
            "text": "a styling convention",
            "correct": false
          },
          {
            "id": "C",
            "text": "a debugging tool only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a database table",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are pipelines useful?",
        "options": [
          {
            "id": "A",
            "text": "They make systems easier to inspect and debug",
            "correct": true
          },
          {
            "id": "B",
            "text": "They remove the need for validation",
            "correct": false
          },
          {
            "id": "C",
            "text": "They make every stage independent of the previous one",
            "correct": false
          },
          {
            "id": "D",
            "text": "They replace functions",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow is <strong>Data Shapes</strong>. Once you see the stages, the next question is: what exactly is moving through them?</p>"
  },
  {
    "number": 6,
    "slug": "data-shapes",
    "fileName": "006-data-shapes.md",
    "title": "Data Shapes",
    "previousQuiz": [
      {
        "prompt": "A pipeline helps you:",
        "options": [
          {
            "id": "A",
            "text": "hide system stages",
            "correct": false
          },
          {
            "id": "B",
            "text": "see work as a sequence of stages",
            "correct": true
          },
          {
            "id": "C",
            "text": "avoid side effects completely",
            "correct": false
          },
          {
            "id": "D",
            "text": "remove the need for abstraction",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is a pipeline useful?",
        "options": [
          {
            "id": "A",
            "text": "It makes debugging and stage inspection easier",
            "correct": true
          },
          {
            "id": "B",
            "text": "It guarantees that every stage is correct",
            "correct": false
          },
          {
            "id": "C",
            "text": "It replaces validation",
            "correct": false
          },
          {
            "id": "D",
            "text": "It removes the need for inputs and outputs",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A data shape is the structure of the information your system is working with.</p>\n<p>Not just the values. The shape.</p>\n<p>Examples:</p>\n<ul><li>a single string</li><li>a list of records</li><li>an object with named fields</li><li>a nested structure with arrays inside it</li></ul>",
    "whyItMattersHtml": "<p>Most software mistakes are not really syntax mistakes. They are shape mistakes.</p>\n<p>The system expects one structure and receives another. Or the shape is never clearly defined, so every stage makes up its own version.</p>\n<p>Agents are much better when the data shape is explicit. If the shape is fuzzy, the output usually gets fuzzy too.</p>",
    "inPracticeHtml": "<p>Examples of shape questions:</p>\n<ul><li>what fields does a tender need?</li><li>which ones are required?</li><li>which ones are optional?</li><li>what does the next stage rely on?</li></ul>\n<p>A good shape turns raw information into something the rest of the system can trust.</p>",
    "tinyLabPath": "lessons/tinylabs/006-data-shapes-records.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>compare messy raw input with structured records</li><li>inspect what becomes easier once the shape is stable</li></ul>\n<p>What to notice:</p>\n<ul><li>once the shape is clear, the rest of the pipeline gets simpler</li><li>fuzzy shape creates downstream confusion fast</li></ul>",
    "promptYourAgent": "Before writing the feature, define the data shape.\nShow me:\n1. the input shape,\n2. the normalized internal shape,\n3. the output shape,\n4. required fields,\n5. optional fields,\n6. and which later stages depend on each field.",
    "addToInstructions": "Define input, internal, and output data shapes explicitly before implementing logic.",
    "quickCheck": [
      {
        "prompt": "A data shape is:",
        "options": [
          {
            "id": "A",
            "text": "just the raw values",
            "correct": false
          },
          {
            "id": "B",
            "text": "the structure of the information",
            "correct": true
          },
          {
            "id": "C",
            "text": "a frontend-only concern",
            "correct": false
          },
          {
            "id": "D",
            "text": "an optional formatting choice",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do shape mistakes matter?",
        "options": [
          {
            "id": "A",
            "text": "Because syntax becomes impossible",
            "correct": false
          },
          {
            "id": "B",
            "text": "Because later stages may receive the wrong structure",
            "correct": true
          },
          {
            "id": "C",
            "text": "Because they remove state from the system",
            "correct": false
          },
          {
            "id": "D",
            "text": "Because they only affect UI color",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Tomorrow is <strong>Inputs, Outputs, and Boundaries</strong>. Once the shape is clear, the next question is where one unit starts and ends.</p>"
  },
  {
    "number": 7,
    "slug": "inputs-and-outputs",
    "fileName": "007-inputs-and-outputs.md",
    "title": "Inputs, Outputs, and Boundaries",
    "previousQuiz": [
      {
        "prompt": "A data shape describes:",
        "options": [
          {
            "id": "A",
            "text": "only the values inside a list",
            "correct": false
          },
          {
            "id": "B",
            "text": "the structure of the information",
            "correct": true
          },
          {
            "id": "C",
            "text": "just the UI layout",
            "correct": false
          },
          {
            "id": "D",
            "text": "the deployment process",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is explicit shape useful?",
        "options": [
          {
            "id": "A",
            "text": "It makes later stages easier to trust and reason about",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for interfaces",
            "correct": false
          },
          {
            "id": "C",
            "text": "It replaces pipelines",
            "correct": false
          },
          {
            "id": "D",
            "text": "It only matters in TypeScript",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Every useful unit in a system becomes easier to reason about when you can say:</p>\n<ul><li>what goes in</li><li>what comes out</li><li>where the boundary is</li></ul>\n<p>A boundary is the edge of responsibility. It tells you what this part of the system owns and what it does not.</p>",
    "whyItMattersHtml": "<p>Messy software often has fuzzy boundaries. You can’t tell:</p>\n<ul><li>what a function expects</li><li>what it returns</li><li>whether it mutates anything else</li><li>where one responsibility stops and another starts</li></ul>\n<p>Agents do much better when the boundary is explicit.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>a validator receives raw input and returns validated data</li><li>a saver receives validated data and writes it to storage</li><li>a filter receives tenders and returns a smaller list</li></ul>\n<p>Useful questions:</p>\n<ul><li>what exactly is the input?</li><li>what exactly is the output?</li><li>what should this unit not be responsible for?</li><li>where is the clean handoff to the next part?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/007-io-boundaries.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>compare a clean input/output boundary with a messy mixed one</li><li>observe which version is easier to reason about</li></ul>\n<p>What to notice:</p>\n<ul><li>the cleaner the boundary, the easier it is to test and delegate</li><li>fuzzy boundaries are where systems start leaking responsibilities</li></ul>",
    "promptYourAgent": "For this feature, define the boundaries before writing code.\nFor each unit, tell me:\n1. what input it accepts,\n2. what output it returns,\n3. what it is responsible for,\n4. and what it should explicitly not do.",
    "addToInstructions": "Make boundaries explicit: define clear inputs, outputs, and responsibility for each unit before implementation.",
    "quickCheck": [
      {
        "prompt": "A boundary is:",
        "options": [
          {
            "id": "A",
            "text": "a file extension",
            "correct": false
          },
          {
            "id": "B",
            "text": "the edge of responsibility for a system part",
            "correct": true
          },
          {
            "id": "C",
            "text": "a side effect only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a deployment environment",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do explicit inputs and outputs help?",
        "options": [
          {
            "id": "A",
            "text": "They make units easier to test, inspect, and delegate",
            "correct": true
          },
          {
            "id": "B",
            "text": "They remove the need for validation",
            "correct": false
          },
          {
            "id": "C",
            "text": "They make all code pure automatically",
            "correct": false
          },
          {
            "id": "D",
            "text": "They eliminate architecture decisions",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next comes <strong>Invariants</strong>. Once a boundary is clear, the next question is: what must remain true on either side of it?</p>"
  },
  {
    "number": 8,
    "slug": "invariants",
    "fileName": "008-invariants.md",
    "title": "Invariants",
    "previousQuiz": [
      {
        "prompt": "A boundary is:",
        "options": [
          {
            "id": "A",
            "text": "the edge of responsibility for a system part",
            "correct": true
          },
          {
            "id": "B",
            "text": "a styling choice",
            "correct": false
          },
          {
            "id": "C",
            "text": "a type of database",
            "correct": false
          },
          {
            "id": "D",
            "text": "a deployment command",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Clear inputs and outputs help because they:",
        "options": [
          {
            "id": "A",
            "text": "remove all side effects",
            "correct": false
          },
          {
            "id": "B",
            "text": "make units easier to test and delegate",
            "correct": true
          },
          {
            "id": "C",
            "text": "replace abstractions",
            "correct": false
          },
          {
            "id": "D",
            "text": "make validation unnecessary",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>An invariant is something that must remain true.</p>\n<p>Not something that is usually true. Not something that is true when the system is lucky.</p>\n<p>Something that must remain true if the system is still behaving correctly.</p>",
    "whyItMattersHtml": "<p>Invariants are one of the fastest ways to judge whether a system is healthy.</p>\n<p>With coding agents, this matters even more. A generated solution can look convincing while silently violating what the system must preserve.</p>\n<p>If you know the invariant, you know what to check first.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>every tender must have a stable identifier</li><li>every saved record must belong to a portal</li><li>every lesson unlock must depend on quiz completion</li><li>a function that claims to be pure must not change outside state</li></ul>\n<p>Useful questions:</p>\n<ul><li>What must remain true here?</li><li>If this breaks, what deeper rule got violated?</li><li>Which invariant would catch the most expensive bug fastest?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/008-invariants-checker.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>inspect records that look almost right</li><li>see which ones still fail the invariant check</li></ul>\n<p>What to notice:</p>\n<ul><li>“almost correct” is often still wrong</li><li>invariants let you review software with much less hand-waving</li></ul>",
    "promptYourAgent": "Before implementing this feature, identify the invariants.\nList:\n1. what must remain true,\n2. what data must always exist,\n3. what relationships must never break,\n4. and which invariant would be most important to test first.",
    "addToInstructions": "When implementing or changing a feature, identify the invariants first and preserve them explicitly.",
    "quickCheck": [
      {
        "prompt": "An invariant is:",
        "options": [
          {
            "id": "A",
            "text": "something that must remain true",
            "correct": true
          },
          {
            "id": "B",
            "text": "a temporary variable",
            "correct": false
          },
          {
            "id": "C",
            "text": "a UI element",
            "correct": false
          },
          {
            "id": "D",
            "text": "a naming preference",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are invariants useful with coding agents?",
        "options": [
          {
            "id": "A",
            "text": "They help judge whether generated code preserved system truth",
            "correct": true
          },
          {
            "id": "B",
            "text": "They remove the need for interfaces",
            "correct": false
          },
          {
            "id": "C",
            "text": "They replace pipelines",
            "correct": false
          },
          {
            "id": "D",
            "text": "They guarantee perfect output",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Modules</strong>. Once you know what must remain true, the next question is how to split the system into manageable parts.</p>"
  },
  {
    "number": 9,
    "slug": "modules",
    "fileName": "009-modules.md",
    "title": "Modules",
    "previousQuiz": [
      {
        "prompt": "An invariant is:",
        "options": [
          {
            "id": "A",
            "text": "a naming convention",
            "correct": false
          },
          {
            "id": "B",
            "text": "something that must remain true",
            "correct": true
          },
          {
            "id": "C",
            "text": "a side effect",
            "correct": false
          },
          {
            "id": "D",
            "text": "a deployment target",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do invariants matter?",
        "options": [
          {
            "id": "A",
            "text": "They help detect when a system has violated its core rules",
            "correct": true
          },
          {
            "id": "B",
            "text": "They make code shorter automatically",
            "correct": false
          },
          {
            "id": "C",
            "text": "They replace testing entirely",
            "correct": false
          },
          {
            "id": "D",
            "text": "They remove architecture decisions",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A module is a part of the system with a clear responsibility.</p>\n<p>It is not just a file. It is a boundary around one meaningful job.</p>\n<p>Good modules make systems easier to understand, change, and review.</p>",
    "whyItMattersHtml": "<p>As systems grow, the problem is often not lack of logic. It is lack of structure.</p>\n<p>Without module thinking, code becomes one large tangle. Agents are especially likely to produce this if the system is not cleanly divided.</p>",
    "inPracticeHtml": "<p>Examples of modules:</p>\n<ul><li>scraping</li><li>parsing</li><li>filtering</li><li>persistence</li><li>UI rendering</li><li>lesson progression</li></ul>\n<p>Useful questions:</p>\n<ul><li>what is this module responsible for?</li><li>what should not live here?</li><li>what can other parts depend on safely?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/009-module-splitter.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>assign responsibilities to different modules</li><li>try the blob, messy, and cleaner presets</li><li>run change requests and watch the blast radius change</li></ul>\n<p>What to notice:</p>\n<ul><li>modularity is about responsibility, not file count</li><li>a good split keeps one change from touching unrelated modules</li><li>agent-friendly structure means smaller, clearer ownership boundaries</li></ul>",
    "promptYourAgent": "Break this feature into modules.\nFor each module, tell me:\n1. its main responsibility,\n2. what it should expose,\n3. what it should not contain,\n4. and which neighboring modules it should interact with.",
    "addToInstructions": "Prefer modules with one clear responsibility. Do not mix unrelated concerns into one file or component.",
    "quickCheck": [
      {
        "prompt": "A module is best understood as:",
        "options": [
          {
            "id": "A",
            "text": "any random file",
            "correct": false
          },
          {
            "id": "B",
            "text": "a part of the system with a clear responsibility",
            "correct": true
          },
          {
            "id": "C",
            "text": "a UI widget only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a deployment environment",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do modules matter?",
        "options": [
          {
            "id": "A",
            "text": "They make systems easier to understand and change",
            "correct": true
          },
          {
            "id": "B",
            "text": "They remove the need for interfaces",
            "correct": false
          },
          {
            "id": "C",
            "text": "They automatically validate data",
            "correct": false
          },
          {
            "id": "D",
            "text": "They prevent all bugs",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Interfaces</strong>. Once the system is split into modules, the next question is how those parts agree with each other.</p>"
  },
  {
    "number": 10,
    "slug": "interfaces",
    "fileName": "010-interfaces.md",
    "title": "Interfaces",
    "previousQuiz": [
      {
        "prompt": "A module should primarily have:",
        "options": [
          {
            "id": "A",
            "text": "one clear responsibility",
            "correct": true
          },
          {
            "id": "B",
            "text": "many mixed jobs",
            "correct": false
          },
          {
            "id": "C",
            "text": "no boundaries",
            "correct": false
          },
          {
            "id": "D",
            "text": "only UI code",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do modules help with agents?",
        "options": [
          {
            "id": "A",
            "text": "They reduce the chance of giant tangled generated code",
            "correct": true
          },
          {
            "id": "B",
            "text": "They make prompts unnecessary",
            "correct": false
          },
          {
            "id": "C",
            "text": "They eliminate the need for testing",
            "correct": false
          },
          {
            "id": "D",
            "text": "They remove state from the system",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>An interface is the agreement between parts of a system.</p>\n<p>It defines what one part expects and what another part promises to provide.</p>",
    "whyItMattersHtml": "<p>You can have good modules and still have a messy system if the handoffs between them are vague.</p>\n<p>Interfaces are what make software parts composable. They are also one of the highest-leverage tools for working well with coding agents.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>a function signature</li><li>a route request/response shape</li><li>a parser output contract</li><li>a save function that guarantees a certain return shape</li></ul>\n<p>Useful questions:</p>\n<ul><li>what does this part promise?</li><li>what does it need from others?</li><li>which assumptions are public and which are internal?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/010-interface-contracts.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>build the contract for <code>saveTender(...)</code></li><li>change the input, failure, and success shapes</li><li>run the compatibility check and watch which consumers break or stabilize</li></ul>\n<p>What to notice:</p>\n<ul><li>vague interfaces force downstream guessing</li><li>structured failure and stable success output make systems easier to compose</li><li>a good interface reduces both human ambiguity and agent implementation drift</li></ul>",
    "promptYourAgent": "Define the interface for this feature before implementation.\nShow:\n1. input contract,\n2. output contract,\n3. required fields,\n4. failure shape,\n5. and what should stay internal.",
    "addToInstructions": "Define interfaces explicitly before implementation. Preserve contracts unless a contract change is intentional.",
    "quickCheck": [
      {
        "prompt": "An interface is:",
        "options": [
          {
            "id": "A",
            "text": "the agreement between system parts",
            "correct": true
          },
          {
            "id": "B",
            "text": "a deployment script",
            "correct": false
          },
          {
            "id": "C",
            "text": "a side effect",
            "correct": false
          },
          {
            "id": "D",
            "text": "a styling pattern",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are interfaces important with agents?",
        "options": [
          {
            "id": "A",
            "text": "They reduce ambiguity and constrain the implementation correctly",
            "correct": true
          },
          {
            "id": "B",
            "text": "They make modules unnecessary",
            "correct": false
          },
          {
            "id": "C",
            "text": "They replace abstractions",
            "correct": false
          },
          {
            "id": "D",
            "text": "They remove the need for prompts",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Validation</strong>. Once interfaces are clear, the next question is how to protect those boundaries from bad input.</p>"
  },
  {
    "number": 11,
    "slug": "validation",
    "fileName": "011-validation.md",
    "title": "Validation",
    "previousQuiz": [
      {
        "prompt": "An interface is:",
        "options": [
          {
            "id": "A",
            "text": "the agreement between parts of a system",
            "correct": true
          },
          {
            "id": "B",
            "text": "a file extension",
            "correct": false
          },
          {
            "id": "C",
            "text": "a type of abstraction only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a message queue",
            "correct": false
          }
        ]
      },
      {
        "prompt": "What do interfaces help with?",
        "options": [
          {
            "id": "A",
            "text": "clean handoffs between system parts",
            "correct": true
          },
          {
            "id": "B",
            "text": "removing all contracts",
            "correct": false
          },
          {
            "id": "C",
            "text": "replacing modules",
            "correct": false
          },
          {
            "id": "D",
            "text": "making every system pure",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Validation checks whether incoming data is acceptable before the rest of the system trusts it.</p>\n<p>It is a boundary defense.</p>",
    "whyItMattersHtml": "<p>Without validation, systems start carrying bad input inward. Once that happens, bugs become harder to locate because the real mistake happened earlier.</p>\n<p>Agents also tend to build happy-path code unless validation is specified clearly.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>reject missing identifiers</li><li>reject malformed request payloads</li><li>reject invalid configuration</li><li>reject incomplete normalized records</li></ul>\n<p>Useful questions:</p>\n<ul><li>what must be present?</li><li>what counts as acceptable?</li><li>which checks are structural vs business rules?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/011-validation-gate.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>compare accepted vs rejected records</li><li>see which invalid rows should never pass the boundary</li></ul>",
    "promptYourAgent": "Add validation rules for this feature.\nShow me:\n1. required fields,\n2. invalid cases,\n3. what should be rejected immediately,\n4. and the error shape returned when validation fails.",
    "addToInstructions": "Validate at boundaries before persisting, transforming, or acting on input.",
    "quickCheck": [
      {
        "prompt": "Validation is mainly about:",
        "options": [
          {
            "id": "A",
            "text": "checking whether input is acceptable before trusting it",
            "correct": true
          },
          {
            "id": "B",
            "text": "formatting comments",
            "correct": false
          },
          {
            "id": "C",
            "text": "replacing interfaces",
            "correct": false
          },
          {
            "id": "D",
            "text": "reducing file count",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is early validation useful?",
        "options": [
          {
            "id": "A",
            "text": "It stops bad input from spreading deeper into the system",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for observability",
            "correct": false
          },
          {
            "id": "C",
            "text": "It makes side effects disappear",
            "correct": false
          },
          {
            "id": "D",
            "text": "It replaces invariants",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Parsing vs Meaning</strong>. Validation tells us whether data is acceptable. The next lesson distinguishes between reading structure and actually understanding significance.</p>"
  },
  {
    "number": 12,
    "slug": "parsing-vs-meaning",
    "fileName": "012-parsing-vs-meaning.md",
    "title": "Parsing vs Meaning",
    "previousQuiz": [
      {
        "prompt": "Validation is about:",
        "options": [
          {
            "id": "A",
            "text": "accepting everything",
            "correct": false
          },
          {
            "id": "B",
            "text": "checking whether input is acceptable before trusting it",
            "correct": true
          },
          {
            "id": "C",
            "text": "replacing modules",
            "correct": false
          },
          {
            "id": "D",
            "text": "choosing a framework",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does validation matter?",
        "options": [
          {
            "id": "A",
            "text": "It stops bad input from spreading through the system",
            "correct": true
          },
          {
            "id": "B",
            "text": "It makes interfaces unnecessary",
            "correct": false
          },
          {
            "id": "C",
            "text": "It replaces persistence",
            "correct": false
          },
          {
            "id": "D",
            "text": "It guarantees perfect output",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Parsing means extracting structure. Meaning means understanding what that structure implies.</p>\n<p>These are related, but not the same.</p>",
    "whyItMattersHtml": "<p>Systems often parse something successfully and then act as if they fully understand it. That is where many mistakes begin.</p>\n<p>Agents are especially prone to blurring these layers if the workflow is not clearly separated.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>a field can be parsed as a string, but still need interpretation</li><li>a category can be extracted, but still be too vague to drive filtering</li><li>a title can be readable, but still not tell you whether the tender is relevant</li></ul>\n<p>Useful questions:</p>\n<ul><li>what did we successfully extract?</li><li>what still needs interpretation?</li><li>which assumptions are dangerous if we hide them?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/012-parse-vs-meaning.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>look at parsed structure</li><li>compare it with the meaning questions still left open</li></ul>",
    "promptYourAgent": "Separate this workflow into parsing and meaning.\nShow me:\n1. what is just structural extraction,\n2. what requires interpretation,\n3. where assumptions enter,\n4. and where classification should happen.",
    "addToInstructions": "Separate parsing from interpretation. Do not assume extracted structure already carries correct meaning.",
    "quickCheck": [
      {
        "prompt": "Parsing is:",
        "options": [
          {
            "id": "A",
            "text": "extracting structure",
            "correct": true
          },
          {
            "id": "B",
            "text": "fully understanding significance",
            "correct": false
          },
          {
            "id": "C",
            "text": "a side effect only",
            "correct": false
          },
          {
            "id": "D",
            "text": "a type of persistence",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is the distinction important?",
        "options": [
          {
            "id": "A",
            "text": "Because structured data can still be semantically unclear",
            "correct": true
          },
          {
            "id": "B",
            "text": "Because parsing replaces validation",
            "correct": false
          },
          {
            "id": "C",
            "text": "Because meaning is always obvious",
            "correct": false
          },
          {
            "id": "D",
            "text": "Because interfaces disappear",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Persistence and Event Flow</strong>. Once data has shape and meaning, the next questions are what survives and what triggers what over time.</p>"
  },
  {
    "number": 13,
    "slug": "persistence-and-event-flow",
    "fileName": "013-persistence-and-event-flow.md",
    "title": "Persistence and Event Flow",
    "previousQuiz": [
      {
        "prompt": "Parsing is:",
        "options": [
          {
            "id": "A",
            "text": "extracting structure",
            "correct": true
          },
          {
            "id": "B",
            "text": "fully understanding meaning",
            "correct": false
          },
          {
            "id": "C",
            "text": "only saving data",
            "correct": false
          },
          {
            "id": "D",
            "text": "debugging infrastructure",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is parsing vs meaning important?",
        "options": [
          {
            "id": "A",
            "text": "Because extracted structure can still need interpretation",
            "correct": true
          },
          {
            "id": "B",
            "text": "Because parsing removes the need for validation",
            "correct": false
          },
          {
            "id": "C",
            "text": "Because meaning is always obvious",
            "correct": false
          },
          {
            "id": "D",
            "text": "Because pipelines are unnecessary",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Persistence is about what survives beyond the current run. Event flow is about what happens, in what order, and why.</p>\n<p>These belong together because real systems are not just static structures. They carry things forward over time, and they react to events in sequence.</p>",
    "whyItMattersHtml": "<p>Without persistence, systems forget. Without event flow, systems become hard to reason about because the order of actions becomes fuzzy.</p>\n<p>Agents often build individual parts well, but lose the bigger timeline unless it is made explicit.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>a lesson state file persists progress across days</li><li>a shortlist persists after a restart</li><li>submit → validate → save → update UI is an event flow</li><li>refresh → read persisted state → restore visible view is another event flow</li></ul>\n<p>Useful questions:</p>\n<ul><li>what must survive a restart?</li><li>what can stay temporary?</li><li>what event starts this chain?</li><li>what must happen before the next step?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/013-persistence-and-event-flow.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>test temporary vs persistent state</li><li>run good and bad event orders</li><li>refresh and compare what survives and what only looked successful</li></ul>\n<p>What to notice:</p>\n<ul><li>some values survive, some vanish</li><li>the same system components produce different outcomes depending on order</li><li>visible success is not the same as durable success</li></ul>",
    "promptYourAgent": "Map this feature in terms of persistence and event flow.\nShow:\n1. what state must survive,\n2. what can stay temporary,\n3. the main event sequence,\n4. and what order constraints must remain true.",
    "addToInstructions": "Explicitly separate what must persist from what is temporary, and make event order visible in the design.",
    "quickCheck": [
      {
        "prompt": "Persistence is about:",
        "options": [
          {
            "id": "A",
            "text": "what survives beyond the current run",
            "correct": true
          },
          {
            "id": "B",
            "text": "UI styling",
            "correct": false
          },
          {
            "id": "C",
            "text": "removing state",
            "correct": false
          },
          {
            "id": "D",
            "text": "replacing validation",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Event flow is about:",
        "options": [
          {
            "id": "A",
            "text": "file names",
            "correct": false
          },
          {
            "id": "B",
            "text": "what happens in what order and why",
            "correct": true
          },
          {
            "id": "C",
            "text": "only database writes",
            "correct": false
          },
          {
            "id": "D",
            "text": "deployment pipelines",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Error Handling and Observability</strong>. Once a system persists state and reacts over time, the next question is how it behaves when things go wrong and how we see that clearly.</p>"
  },
  {
    "number": 14,
    "slug": "error-handling-and-observability",
    "fileName": "014-error-handling-and-observability.md",
    "title": "Error Handling and Observability",
    "previousQuiz": [
      {
        "prompt": "Persistence is about:",
        "options": [
          {
            "id": "A",
            "text": "what survives beyond the current run",
            "correct": true
          },
          {
            "id": "B",
            "text": "file naming style",
            "correct": false
          },
          {
            "id": "C",
            "text": "replacing event flow",
            "correct": false
          },
          {
            "id": "D",
            "text": "avoiding state",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Event flow is about:",
        "options": [
          {
            "id": "A",
            "text": "what happens in what order and why",
            "correct": true
          },
          {
            "id": "B",
            "text": "only data shapes",
            "correct": false
          },
          {
            "id": "C",
            "text": "only modules",
            "correct": false
          },
          {
            "id": "D",
            "text": "comments in code",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Error handling is how a system represents and responds to failure. Observability is how a system makes its internal behavior visible enough to inspect.</p>\n<p>These belong together because failure only becomes manageable when it is both handled and visible.</p>",
    "whyItMattersHtml": "<p>A system without error handling fails messily. A system without observability fails invisibly.</p>\n<p>Agents often generate happy-path implementations first. That makes these two concepts essential for making agent-built systems reliable.</p>",
    "inPracticeHtml": "<p>Examples:</p>\n<ul><li>return a structured validation error instead of crashing vaguely</li><li>log stage counts during a scrape</li><li>show which stage failed and why</li><li>preserve enough context to debug without drowning in noise</li></ul>\n<p>Useful questions:</p>\n<ul><li>what failure modes exist here?</li><li>how should they be represented?</li><li>what evidence will the system leave behind?</li><li>what log or checkpoint would make this easier to debug?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/014-error-handling-and-observability.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>choose how failure is represented</li><li>choose how much evidence the system leaves behind</li><li>run the failing scrape and compare diagnosis quality</li></ul>\n<p>What to notice:</p>\n<ul><li>failure needs a shape</li><li>visibility turns guesswork into diagnosis</li><li>handling and observability are much stronger together than apart</li></ul>",
    "promptYourAgent": "Design the error handling and observability for this feature.\nShow:\n1. major failure modes,\n2. how each failure should be represented,\n3. what logs/checkpoints should exist,\n4. and what evidence would make debugging fast.",
    "addToInstructions": "Represent failures explicitly and make stage-level behavior observable through clear logs or checkpoints.",
    "quickCheck": [
      {
        "prompt": "Error handling is about:",
        "options": [
          {
            "id": "A",
            "text": "hiding all failure",
            "correct": false
          },
          {
            "id": "B",
            "text": "representing and responding to failure clearly",
            "correct": true
          },
          {
            "id": "C",
            "text": "removing side effects",
            "correct": false
          },
          {
            "id": "D",
            "text": "replacing interfaces",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Observability is about:",
        "options": [
          {
            "id": "A",
            "text": "making internal behavior visible enough to inspect",
            "correct": true
          },
          {
            "id": "B",
            "text": "deleting logs",
            "correct": false
          },
          {
            "id": "C",
            "text": "preventing all bugs",
            "correct": false
          },
          {
            "id": "D",
            "text": "choosing a framework",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next we enter the agent-focused block with <strong>Specs vs Prompts</strong>. Once the system concepts are in place, the next step is learning how to direct agents with structure instead of hope.</p>"
  },
  {
    "number": 15,
    "slug": "specs-vs-prompts",
    "fileName": "015-specs-vs-prompts.md",
    "title": "Specs vs Prompts",
    "previousQuiz": [
      {
        "prompt": "Error handling is mainly about:",
        "options": [
          {
            "id": "A",
            "text": "hiding failures",
            "correct": false
          },
          {
            "id": "B",
            "text": "representing and responding to failure clearly",
            "correct": true
          },
          {
            "id": "C",
            "text": "avoiding side effects",
            "correct": false
          },
          {
            "id": "D",
            "text": "reducing file size",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Observability is mainly about:",
        "options": [
          {
            "id": "A",
            "text": "making internal behavior visible enough to inspect",
            "correct": true
          },
          {
            "id": "B",
            "text": "replacing validation",
            "correct": false
          },
          {
            "id": "C",
            "text": "avoiding logs entirely",
            "correct": false
          },
          {
            "id": "D",
            "text": "simplifying color schemes",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A prompt asks for action. A spec constrains the shape of the action.</p>\n<p>You usually need both.</p>",
    "whyItMattersHtml": "<p>A lot of bad agent output is not caused by weak models. It is caused by weak constraints.</p>\n<p>If you only give a prompt, the agent fills in too much architecture on its own. If you pair the prompt with a spec, the work has structure.</p>",
    "inPracticeHtml": "<p>Prompt:</p>\n<ul><li>build a scraper for this portal</li></ul>\n<p>Spec:</p>\n<ul><li>preserve source links</li><li>validate records before saving</li><li>keep extraction separate from filtering</li><li>expose counts and errors</li></ul>\n<p>Useful questions:</p>\n<ul><li>what is the goal?</li><li>what are the constraints?</li><li>what must not drift?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/015-spec-vs-prompt.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>build an agent request by choosing prompt items and spec items</li><li>compare a weak request to a stronger one</li><li>watch drift risk change as constraints are added</li></ul>\n<p>What to notice:</p>\n<ul><li>prompts create motion</li><li>specs create reliability</li><li>when the spec is missing, the model invents architecture</li></ul>",
    "promptYourAgent": "Take this feature request and split it into:\n1. the prompt (the goal),\n2. the spec (constraints and invariants),\n3. and the review checklist I should use after implementation.",
    "addToInstructions": "When planning work, separate the goal prompt from the implementation constraints and invariants.",
    "quickCheck": [
      {
        "prompt": "A prompt mainly:",
        "options": [
          {
            "id": "A",
            "text": "constrains architecture fully",
            "correct": false
          },
          {
            "id": "B",
            "text": "asks for action",
            "correct": true
          },
          {
            "id": "C",
            "text": "replaces interfaces",
            "correct": false
          },
          {
            "id": "D",
            "text": "guarantees reliability",
            "correct": false
          }
        ]
      },
      {
        "prompt": "A spec mainly:",
        "options": [
          {
            "id": "A",
            "text": "adds style only",
            "correct": false
          },
          {
            "id": "B",
            "text": "constrains what the action must preserve",
            "correct": true
          },
          {
            "id": "C",
            "text": "replaces prompts completely",
            "correct": false
          },
          {
            "id": "D",
            "text": "removes the need for review",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Decomposition</strong>. Once you know the goal and constraints, the next question is how to cut the work into pieces an agent can actually handle.</p>"
  },
  {
    "number": 16,
    "slug": "decomposition",
    "fileName": "016-decomposition.md",
    "title": "Decomposition",
    "previousQuiz": [
      {
        "prompt": "A prompt mainly:",
        "options": [
          {
            "id": "A",
            "text": "asks for action",
            "correct": true
          },
          {
            "id": "B",
            "text": "defines all invariants automatically",
            "correct": false
          },
          {
            "id": "C",
            "text": "replaces modules",
            "correct": false
          },
          {
            "id": "D",
            "text": "validates input",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does a spec matter?",
        "options": [
          {
            "id": "A",
            "text": "It constrains what the agent must preserve",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for prompts",
            "correct": false
          },
          {
            "id": "C",
            "text": "It makes review unnecessary",
            "correct": false
          },
          {
            "id": "D",
            "text": "It only changes wording style",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Decomposition is the act of breaking a problem into smaller parts that can be reasoned about and built safely.</p>",
    "whyItMattersHtml": "<p>Large vague tasks cause both humans and agents to produce vague solutions.</p>\n<p>The quality of the decomposition often matters more than the quality of the model.</p>",
    "inPracticeHtml": "<p>Instead of:</p>\n<ul><li>build the whole scraper</li></ul>\n<p>Break it into:</p>\n<ul><li>identify public entry point</li><li>fetch listing</li><li>extract records</li><li>normalize fields</li><li>classify relevance</li><li>persist results</li></ul>\n<p>Useful questions:</p>\n<ul><li>what are the natural stages?</li><li>which step has the most uncertainty?</li><li>what is the smallest useful first slice?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/016-decomposition-cuts.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>assign responsibilities to stages</li><li>compare a muddy cut with a cleaner decomposition</li><li>see how inspectability and safety change</li></ul>\n<p>What to notice:</p>\n<ul><li>a bad cut creates muddy work</li><li>a good cut makes progress inspectable</li></ul>",
    "promptYourAgent": "Decompose this feature into safe implementation steps.\nFor each step, give:\n1. objective,\n2. input/output,\n3. dependencies,\n4. and what can be validated before moving on.",
    "addToInstructions": "Break large tasks into clear stages with explicit validation points before implementation.",
    "quickCheck": [
      {
        "prompt": "Decomposition is about:",
        "options": [
          {
            "id": "A",
            "text": "making a task sound bigger",
            "correct": false
          },
          {
            "id": "B",
            "text": "breaking a problem into buildable parts",
            "correct": true
          },
          {
            "id": "C",
            "text": "avoiding architecture",
            "correct": false
          },
          {
            "id": "D",
            "text": "removing modules",
            "correct": false
          }
        ]
      },
      {
        "prompt": "A good decomposition should:",
        "options": [
          {
            "id": "A",
            "text": "make checking easier, not just coding easier",
            "correct": true
          },
          {
            "id": "B",
            "text": "hide all stages",
            "correct": false
          },
          {
            "id": "C",
            "text": "always maximize file count",
            "correct": false
          },
          {
            "id": "D",
            "text": "avoid uncertainty",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Contracts for Generated Code</strong>. Once the work is split into parts, the next question is what each generated part must preserve.</p>"
  },
  {
    "number": 17,
    "slug": "contracts-for-generated-code",
    "fileName": "017-contracts-for-generated-code.md",
    "title": "Contracts for Generated Code",
    "previousQuiz": [
      {
        "prompt": "Decomposition is mainly about:",
        "options": [
          {
            "id": "A",
            "text": "making a problem buildable in smaller parts",
            "correct": true
          },
          {
            "id": "B",
            "text": "hiding the system structure",
            "correct": false
          },
          {
            "id": "C",
            "text": "replacing prompts",
            "correct": false
          },
          {
            "id": "D",
            "text": "removing validation",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does decomposition matter with agents?",
        "options": [
          {
            "id": "A",
            "text": "Because models are weak at syntax",
            "correct": false
          },
          {
            "id": "B",
            "text": "Because clear cuts make the work safer and easier to inspect",
            "correct": true
          },
          {
            "id": "C",
            "text": "Because it removes the need for specs",
            "correct": false
          },
          {
            "id": "D",
            "text": "Because all tasks should be done in one pass",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A contract is the set of promises generated code must keep.</p>\n<p>Not just what it tries to do. What it must preserve.</p>",
    "whyItMattersHtml": "<p>Generated code can satisfy the visible task while quietly breaking the system. Contracts stop “looks fine” from replacing “fits the architecture.”</p>",
    "inPracticeHtml": "<p>A contract might say:</p>\n<ul><li>preserve source links</li><li>do not change the DB schema</li><li>keep interfaces stable</li><li>reject invalid input</li><li>keep filtering separate from extraction</li></ul>\n<p>Useful questions:</p>\n<ul><li>what may change?</li><li>what must stay stable?</li><li>what would count as a dangerous success?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/017-generated-code-contracts.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>choose the contract clauses that matter</li><li>test different generated changes against that contract</li><li>watch how weak contracts let dangerous changes slide through</li></ul>",
    "promptYourAgent": "Before implementing this task, write the contract for the generated code.\nInclude:\n1. what may change,\n2. what must stay stable,\n3. required inputs/outputs,\n4. forbidden side effects,\n5. and failure conditions.",
    "addToInstructions": "Before changing a system, define what the generated code must preserve in addition to what it must accomplish.",
    "quickCheck": [
      {
        "prompt": "A contract for generated code is about:",
        "options": [
          {
            "id": "A",
            "text": "stylistic preference only",
            "correct": false
          },
          {
            "id": "B",
            "text": "the promises the code must keep",
            "correct": true
          },
          {
            "id": "C",
            "text": "making code longer",
            "correct": false
          },
          {
            "id": "D",
            "text": "replacing tests",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do contracts matter?",
        "options": [
          {
            "id": "A",
            "text": "They stop plausible output from drifting away from system requirements",
            "correct": true
          },
          {
            "id": "B",
            "text": "They eliminate all debugging",
            "correct": false
          },
          {
            "id": "C",
            "text": "They replace decomposition",
            "correct": false
          },
          {
            "id": "D",
            "text": "They make prompts optional",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Reviewing Agent Output</strong>. Once you know the contract, you can inspect whether the generated code actually kept it.</p>"
  },
  {
    "number": 18,
    "slug": "reviewing-agent-output",
    "fileName": "018-reviewing-agent-output.md",
    "title": "Reviewing Agent Output",
    "previousQuiz": [
      {
        "prompt": "A generated-code contract defines:",
        "options": [
          {
            "id": "A",
            "text": "only variable names",
            "correct": false
          },
          {
            "id": "B",
            "text": "the promises the code must keep",
            "correct": true
          },
          {
            "id": "C",
            "text": "the deployment target only",
            "correct": false
          },
          {
            "id": "D",
            "text": "the lesson order",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does a contract matter?",
        "options": [
          {
            "id": "A",
            "text": "It helps check whether generated code preserved what matters",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for review",
            "correct": false
          },
          {
            "id": "C",
            "text": "It makes side effects irrelevant",
            "correct": false
          },
          {
            "id": "D",
            "text": "It replaces modules",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Reviewing agent output is not reading every line equally. It is checking the right things in the right order.</p>",
    "whyItMattersHtml": "<p>If you review generated code as a wall of text, you burn energy and still miss structure. A better review starts with boundaries, contracts, invariants, side effects, and failure behavior.</p>",
    "inPracticeHtml": "<p>Review questions:</p>\n<ul><li>what changed?</li><li>which boundaries moved?</li><li>did the contract drift?</li><li>are side effects now worse?</li><li>what got harder to observe?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/018-review-lens.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>pick review lenses before reading the change as a wall of code</li><li>run the review and see which structural issues you catch</li><li>compare shallow review to architectural review</li></ul>",
    "promptYourAgent": "Review this generated change using an architectural lens.\nCheck:\n1. interfaces,\n2. invariants,\n3. side effects,\n4. failure behavior,\n5. observability,\n6. and whether the change still matches the contract.",
    "addToInstructions": "Review generated code structurally: check boundaries, interfaces, invariants, side effects, and failure behavior before focusing on line-by-line details.",
    "quickCheck": [
      {
        "prompt": "Reviewing agent output should start with:",
        "options": [
          {
            "id": "A",
            "text": "reading every line equally",
            "correct": false
          },
          {
            "id": "B",
            "text": "structural questions about what changed and what was preserved",
            "correct": true
          },
          {
            "id": "C",
            "text": "styling only",
            "correct": false
          },
          {
            "id": "D",
            "text": "renaming variables",
            "correct": false
          }
        ]
      },
      {
        "prompt": "A strong review lens checks:",
        "options": [
          {
            "id": "A",
            "text": "only syntax",
            "correct": false
          },
          {
            "id": "B",
            "text": "contract, boundaries, and side effects",
            "correct": true
          },
          {
            "id": "C",
            "text": "only performance",
            "correct": false
          },
          {
            "id": "D",
            "text": "only comments",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Debugging Agent-Built Systems</strong>. Once you can review output structurally, the next step is finding the first broken stage when the system misbehaves.</p>"
  },
  {
    "number": 19,
    "slug": "debugging-agent-built-systems",
    "fileName": "019-debugging-agent-built-systems.md",
    "title": "Debugging Agent-Built Systems",
    "previousQuiz": [
      {
        "prompt": "Reviewing agent output should focus first on:",
        "options": [
          {
            "id": "A",
            "text": "random lines of code",
            "correct": false
          },
          {
            "id": "B",
            "text": "structure, contracts, and what changed",
            "correct": true
          },
          {
            "id": "C",
            "text": "emoji usage",
            "correct": false
          },
          {
            "id": "D",
            "text": "color themes",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is structural review useful?",
        "options": [
          {
            "id": "A",
            "text": "It helps catch architectural breakage faster",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for debugging",
            "correct": false
          },
          {
            "id": "C",
            "text": "It replaces prompts",
            "correct": false
          },
          {
            "id": "D",
            "text": "It guarantees correctness",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Debugging agent-built systems means finding the first broken stage, not just the loudest symptom.</p>",
    "whyItMattersHtml": "<p>Agent-built systems often fail in layered ways. The visible problem may be far downstream from the actual cause.</p>\n<p>If you debug by symptom only, you waste time. If you debug by stage, you regain control.</p>",
    "inPracticeHtml": "<p>Useful debugging questions:</p>\n<ul><li>where does the bad output first appear?</li><li>what was the last known good stage?</li><li>is this a parsing problem, a contract problem, a state problem, or a side-effect problem?</li><li>what evidence do we already have?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/019-debug-stage-hunt.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>start from a symptom</li><li>inspect stages one by one</li><li>try to find the first broken stage before wandering too far downstream</li></ul>",
    "promptYourAgent": "Help me debug this system by stages.\nIdentify:\n1. the observed symptom,\n2. the likely pipeline stages involved,\n3. the first stage that should be checked,\n4. the evidence needed to confirm or reject each hypothesis.\nDo not jump straight to a fix.",
    "addToInstructions": "When debugging, find the first broken stage and the last known good stage before proposing fixes.",
    "quickCheck": [
      {
        "prompt": "Good debugging starts with:",
        "options": [
          {
            "id": "A",
            "text": "the loudest symptom only",
            "correct": false
          },
          {
            "id": "B",
            "text": "the first broken stage and the last known good stage",
            "correct": true
          },
          {
            "id": "C",
            "text": "changing random code",
            "correct": false
          },
          {
            "id": "D",
            "text": "rewriting the whole feature",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why is stage-based debugging useful?",
        "options": [
          {
            "id": "A",
            "text": "It narrows the real cause faster",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for logs",
            "correct": false
          },
          {
            "id": "C",
            "text": "It makes contracts irrelevant",
            "correct": false
          },
          {
            "id": "D",
            "text": "It replaces validation",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Next is <strong>Safe Iteration Loops</strong>. Once you can debug failures, the next question is how to structure your build cycle so failures become cheaper.</p>"
  },
  {
    "number": 20,
    "slug": "safe-iteration-loops",
    "fileName": "020-safe-iteration-loops.md",
    "title": "Safe Iteration Loops",
    "previousQuiz": [
      {
        "prompt": "Good debugging means:",
        "options": [
          {
            "id": "A",
            "text": "fixing the symptom immediately",
            "correct": false
          },
          {
            "id": "B",
            "text": "locating the first broken stage",
            "correct": true
          },
          {
            "id": "C",
            "text": "rewriting everything",
            "correct": false
          },
          {
            "id": "D",
            "text": "turning off validation",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why does stage-based debugging help?",
        "options": [
          {
            "id": "A",
            "text": "It finds the real cause faster",
            "correct": true
          },
          {
            "id": "B",
            "text": "It removes the need for observability",
            "correct": false
          },
          {
            "id": "C",
            "text": "It guarantees no future bugs",
            "correct": false
          },
          {
            "id": "D",
            "text": "It replaces contracts",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>A safe iteration loop is a build cycle that keeps progress visible, checkable, and reversible.</p>\n<p>A good loop is short:</p>\n<ul><li>plan</li><li>build</li><li>inspect</li><li>test</li><li>correct</li></ul>",
    "whyItMattersHtml": "<p>Long blind runs feel productive but create expensive surprises. Short loops create controllable progress.</p>\n<p>This is one of the highest-leverage habits in agentic engineering.</p>",
    "inPracticeHtml": "<p>Good loop examples:</p>\n<ul><li>define a contract</li><li>implement a small slice</li><li>inspect output</li><li>run one real check</li><li>fix the first issue</li><li>repeat</li></ul>\n<p>Bad loop examples:</p>\n<ul><li>ask for everything at once</li><li>don’t inspect structure</li><li>only notice problems when the whole feature is “done”</li></ul>",
    "tinyLabPath": "lessons/tinylabs/020-iteration-loop.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>build an iteration loop by choosing slice size, inspection timing, testing, and correction style</li><li>simulate the loop</li><li>compare a blind loop with a safe loop</li></ul>",
    "promptYourAgent": "Help me structure this task as a safe iteration loop.\nShow:\n1. smallest useful first slice,\n2. what to inspect after that slice,\n3. what to test,\n4. and how to decide whether to continue, correct, or stop.",
    "addToInstructions": "Prefer short build-review-correct loops over long blind implementation runs.",
    "quickCheck": [
      {
        "prompt": "A safe iteration loop should be:",
        "options": [
          {
            "id": "A",
            "text": "long and opaque",
            "correct": false
          },
          {
            "id": "B",
            "text": "short, inspectable, and easy to correct",
            "correct": true
          },
          {
            "id": "C",
            "text": "free of testing",
            "correct": false
          },
          {
            "id": "D",
            "text": "purely automatic",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why are short loops better with agents?",
        "options": [
          {
            "id": "A",
            "text": "They reduce the cost of drift and make correction easier",
            "correct": true
          },
          {
            "id": "B",
            "text": "They remove the need for prompts",
            "correct": false
          },
          {
            "id": "C",
            "text": "They make architecture irrelevant",
            "correct": false
          },
          {
            "id": "D",
            "text": "They replace modules",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>Final lesson: <strong>Shipping Real Tools with Agents</strong>. Once you can iterate safely, the last question is how to turn that into something genuinely useful.</p>"
  },
  {
    "number": 21,
    "slug": "shipping-real-tools-with-agents",
    "fileName": "021-shipping-real-tools-with-agents.md",
    "title": "Shipping Real Tools with Agents",
    "previousQuiz": [
      {
        "prompt": "A safe iteration loop should be:",
        "options": [
          {
            "id": "A",
            "text": "short, inspectable, and correctable",
            "correct": true
          },
          {
            "id": "B",
            "text": "hidden and long",
            "correct": false
          },
          {
            "id": "C",
            "text": "free of tests",
            "correct": false
          },
          {
            "id": "D",
            "text": "one giant pass",
            "correct": false
          }
        ]
      },
      {
        "prompt": "Why do short loops matter with agents?",
        "options": [
          {
            "id": "A",
            "text": "They reduce drift and make course correction easier",
            "correct": true
          },
          {
            "id": "B",
            "text": "They replace debugging",
            "correct": false
          },
          {
            "id": "C",
            "text": "They remove the need for contracts",
            "correct": false
          },
          {
            "id": "D",
            "text": "They make validation unnecessary",
            "correct": false
          }
        ]
      }
    ],
    "coreIdeaHtml": "<p>Shipping real tools with agents means combining concepts, architecture, and iteration into something useful enough to survive contact with reality.</p>\n<p>The goal is not demo code. The goal is a working system that solves a real problem without collapsing under its own mess.</p>",
    "whyItMattersHtml": "<p>The point of all the previous lessons is not theory collection. It is practical leverage.</p>\n<p>If you can think in state, boundaries, interfaces, contracts, and loops, you can build much more effectively with agents.</p>",
    "inPracticeHtml": "<p>When shipping, ask:</p>\n<ul><li>what is the smallest useful version?</li><li>what must be reliable first?</li><li>what can stay rough?</li><li>what should be tested before anyone depends on it?</li><li>what instruction should your agent keep following every time?</li></ul>",
    "tinyLabPath": "lessons/tinylabs/021-shipping-checklist.html",
    "tinyLabHtml": "<p>What to do:</p>\n<ul><li>choose scope, reliability target, reality check, and durable agent instruction</li><li>compare a risky shipping plan with a disciplined one</li><li>see how those choices change ship readiness</li></ul>",
    "promptYourAgent": "Help me turn this idea into the smallest real tool worth shipping.\nDefine:\n1. the minimum useful version,\n2. the architecture needed to support it,\n3. the most important risks,\n4. the review checklist before calling it usable,\n5. and the next iteration after that.",
    "addToInstructions": "Optimize for small, useful, reliable systems. Prefer shipping a constrained working tool over expanding a vague ambitious build.",
    "quickCheck": [
      {
        "prompt": "Shipping real tools means:",
        "options": [
          {
            "id": "A",
            "text": "making a flashy demo only",
            "correct": false
          },
          {
            "id": "B",
            "text": "producing a useful system that holds up in reality",
            "correct": true
          },
          {
            "id": "C",
            "text": "avoiding all rough edges before launch",
            "correct": false
          },
          {
            "id": "D",
            "text": "writing the most code possible",
            "correct": false
          }
        ]
      },
      {
        "prompt": "What is the right final habit from this sequence?",
        "options": [
          {
            "id": "A",
            "text": "trust the agent blindly",
            "correct": false
          },
          {
            "id": "B",
            "text": "combine clear concepts, architecture, and iteration to ship useful software",
            "correct": true
          },
          {
            "id": "C",
            "text": "avoid systems thinking",
            "correct": false
          },
          {
            "id": "D",
            "text": "treat prompts as enough by themselves",
            "correct": false
          }
        ]
      }
    ],
    "nextConnectionHtml": "<p>This completes the 21-day foundation. The next phase is not more passive content. It is applying the framework to real builds, real agent workflows, and real tools.</p>"
  }
];
