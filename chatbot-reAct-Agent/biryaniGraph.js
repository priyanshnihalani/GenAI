/**
 * cutting the vegetables
*/

import { END, MessagesAnnotation, StateGraph } from "@langchain/langgraph"
import { writeFileSync } from 'node:fs'

function cutTheVegetables() {
    console.log("Cutting the vegetables...")
}

/**
 * Boil the rice
 */

function boilingTheRice() {
    console.log("Boiling the rice...")
}

/** 
 * Adding the salt to the boiling rice
 */

function addingSalt() {
    console.log("Adding the salt to the boiling rice...")
}

/** Taste the biryani */

function tasteTheBiryani() {
    console.log("Tasting the biryani...")
}

/** Take the decision */

let something = false;
function takeDecision() {
    if (something) {
        return '__end__';
    }
    else {
        something = true;
        return 'addingSalt';
    }

}

const biryaniBuilder = new StateGraph(MessagesAnnotation);
biryaniBuilder.addNode("cutTheVegetables", cutTheVegetables);
biryaniBuilder.addNode("boilingTheRice", boilingTheRice);
biryaniBuilder.addNode("addingSalt", addingSalt);
biryaniBuilder.addNode("tasteTheBiryani", tasteTheBiryani);

biryaniBuilder.addEdge("__start__", 'cutTheVegetables');
biryaniBuilder.addEdge("cutTheVegetables", "boilingTheRice");
biryaniBuilder.addEdge("boilingTheRice", "addingSalt");
biryaniBuilder.addEdge("addingSalt", "tasteTheBiryani");
biryaniBuilder.addConditionalEdges("tasteTheBiryani", takeDecision, {
    '__end__': END,
    'addingSalt': 'addingSalt',
});

const biryaniProcess = biryaniBuilder.compile();

async function main() {
    const drawableGraphGraphState = await biryaniProcess.getGraphAsync();
    const graphStateImage = await drawableGraphGraphState.drawMermaidPng()
    const graphStateArrayBuffer = await graphStateImage.arrayBuffer();
    const filepath = './graphState.png'
    writeFileSync(filepath, new Uint8Array(graphStateArrayBuffer))
    console.log("graph saved to graphState.png");

    const biryaniState = await biryaniProcess.invoke({
        messages: []
    });
    console.log(biryaniState);
}

main();