**AI integration**

I created the AiProvider abstraction so we can have multiple provider and select the active one from the env variables, good for testing or sandboxes, in the production we should have fallback provider to local LLMS or another provider in case the provider that we made had an issue.


**Streaming**

The backend returns the response as events in a progressive way, the FE not handled it as a progressive.

**Conversation context**

In the backend side, we group the project title and description and instruction, also we fetch the last 20 message and send them with the new question.

**State management**

the login token is saved in the localStorage (Zustand), since the whole app will use it, and will still exist when we refresh the page, the other data like projects or messages are came from the server. I am not sure if we should deal with the message in different way, like temporary messages. 

**What would you change with two more days?**

Work on the progressive in the frontend with some styles.
fix the validations and the cases when any error is appeared to be user-friendly
