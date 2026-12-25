import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

export const TimeTravelState = Annotation.Root({
    ...MessagesAnnotation.spec,
})
