import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

const StateAnnotation = Annotation.Root({
    ...MessagesAnnotation.spec,
    draft: Annotation<string>,
    allowResume: Annotation<boolean>,
});

export default StateAnnotation;