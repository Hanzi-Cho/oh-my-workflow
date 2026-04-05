import { StateGraph, END } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";
import { BaseMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { RunnableConfig } from "@langchain/core/runnables";

/**
 * The state representing the workflow evolution process.
 */
interface EvolverState {
  currentModule: string;
  externalUpdate: string;
  analysis: string;
  proposedModule: string;
  isVerified: boolean;
  error?: string;
}

export class OMWEvolver {
  private model: ChatOpenAI;

  constructor(apiKey?: string) {
    this.model = new ChatOpenAI({
      apiKey: apiKey || process.env.OPENAI_API_KEY,
      modelName: "gpt-4o",
      temperature: 0,
    });
  }

  /**
   * Initializes the LangGraph for evolution reasoning.
   */
  private createGraph() {
    const workflow = new StateGraph<EvolverState>({
        channels: {
            currentModule: {
                value: (prev, next) => next ?? prev,
                default: () => ""
            },
            externalUpdate: {
                value: (prev, next) => next ?? prev,
                default: () => ""
            },
            analysis: {
                value: (prev, next) => next ?? prev,
                default: () => ""
            },
            proposedModule: {
                value: (prev, next) => next ?? prev,
                default: () => ""
            },
            isVerified: {
                value: (prev, next) => next ?? prev,
                default: () => false
            },
            error: {
                value: (prev, next) => next ?? prev,
                default: () => undefined
            }
        }
    });

    // 1. Analysis Node
    workflow.addNode("analyze", async (state: EvolverState) => {
      const response = await this.model.invoke([
        new SystemMessage("You are an OMW (OhMyWorkflow) AI Architect. Compare the current module with the external update and identify key improvements, better prompts, or new skills that should be integrated."),
        new HumanMessage(`CURRENT_MODULE:\n${state.currentModule}\n\nEXTERNAL_UPDATE:\n${state.externalUpdate}`)
      ]);
      return { analysis: response.content as string };
    });

    // 2. Rewrite Node
    workflow.addNode("rewrite", async (state: EvolverState) => {
      const response = await this.model.invoke([
        new SystemMessage("You are an OMW AI Architect. Merge the improvements from the external update into the current module. Ensure it follows the OMW documentation standards and doesn't lose existing mission-critical features."),
        new HumanMessage(`ANALYSIS:\n${state.analysis}\n\nCURRENT_MODULE:\n${state.currentModule}`)
      ]);
      return { proposedModule: response.content as string };
    });

    // 3. Verification Node
    workflow.addNode("verify", async (state: EvolverState) => {
      // Logic for checking syntax/structure.
      const isValid = state.proposedModule.length > 0 && state.proposedModule.includes("# ");
      return { isVerified: isValid };
    });

    // DefineEdges
    workflow.addEdge("analyze", "rewrite");
    workflow.addEdge("rewrite", "verify");
    workflow.addConditionalEdges("verify", (state) => (state.isVerified ? END : "rewrite"));

    workflow.setEntryPoint("analyze");
    return workflow.compile();
  }

  /**
   * Run the evolution flow.
   */
  async evolve(currentText: string, updateText: string): Promise<string> {
    const app = this.createGraph();
    const result = await app.invoke({
      currentModule: currentText,
      externalUpdate: updateText,
    });
    return result.proposedModule;
  }
}
