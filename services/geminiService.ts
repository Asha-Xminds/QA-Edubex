
import { GoogleGenAI, Type } from "@google/genai";
import { 
  TestCase, 
  BugReport, 
  CodeReviewResult, 
  PredictiveAnalysis, 
  CoverageGap, 
  PerformanceInsight,
  FormalBugReport
} from "../types";

// Helper to initialize the AI client
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Generates production-ready test scripts based on NL requirements.
   */
  async generateTestScript(requirement: string, framework: string, language: string) {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Act as a Senior QA Automation Engineer. Generate a robust, professional ${framework} test script in ${language} for the following requirement: "${requirement}".
        
        Guidelines:
        - Use Page Object Model if applicable.
        - Include proper setup/teardown.
        - Add 3+ meaningful assertions.
        - Ensure clear comments for each logical block.
        - Return ONLY the executable code inside triple backticks.`,
      });
      return response.text || '';
    } catch (error) {
      console.error("Gemini Error (generateTestScript):", error);
      throw new Error("Failed to generate test script. Please check your inputs.");
    }
  },

  /**
   * Generates a formal, detailed bug report for a specific incident.
   */
  async generateFormalReport(title: string, context: string, env: string): Promise<FormalBugReport> {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Act as a Senior QA Lead. Generate a comprehensive, professional bug report for the following incident.
        Title: ${title}
        Environment: ${env}
        Context/Logs: ${context}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              environment: { type: Type.STRING },
              reproductionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              expectedResult: { type: Type.STRING },
              actualResult: { type: Type.STRING },
              severity: { type: Type.STRING },
              priority: { type: Type.STRING },
              impactAnalysis: { type: Type.STRING },
              remedialActions: { type: Type.ARRAY, items: { type: Type.STRING } },
              regressionStrategy: { type: Type.STRING }
            },
            required: ["title", "summary", "reproductionSteps", "severity", "impactAnalysis"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error (generateFormalReport):", error);
      throw error;
    }
  },

  /**
   * Generates a suite of test cases from a requirement description.
   */
  async generateTestCases(requirement: string, count: number): Promise<TestCase[]> {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate exactly ${count} diverse and comprehensive test cases for this requirement: "${requirement}". Include positive, negative, and edge cases.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                priority: { type: Type.STRING, enum: ['Critical', 'High', 'Medium', 'Low'] },
                category: { type: Type.STRING },
                preconditions: { type: Type.ARRAY, items: { type: Type.STRING } },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                expectedResults: { type: Type.ARRAY, items: { type: Type.STRING } },
                automationStatus: { type: Type.STRING, enum: ['Automated', 'Manual', 'To Be Automated'] }
              },
              required: ["id", "title", "description", "priority", "steps", "expectedResults"]
            }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error("Gemini Error (generateTestCases):", error);
      return [];
    }
  },

  /**
   * Analyzes complex bugs and logs to find root causes.
   */
  async analyzeBug(description: string, logs: string): Promise<BugReport> {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Perform an expert root cause analysis. Bug: "${description}". Data context: "${logs}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              stepsToReproduce: { type: Type.ARRAY, items: { type: Type.STRING } },
              expectedBehavior: { type: Type.STRING },
              actualBehavior: { type: Type.STRING },
              severity: { type: Type.STRING, enum: ['Critical', 'High', 'Medium', 'Low'] },
              priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
              rootCause: { type: Type.STRING },
              fixSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error (analyzeBug):", error);
      throw error;
    }
  },

  /**
   * Static code analysis for quality, security, and performance.
   */
  async reviewCode(code: string): Promise<CodeReviewResult> {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Review this code for vulnerabilities, complexity, and maintainability. Snippet: \n\n${code}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              overallScore: { type: Type.NUMBER },
              complexityScore: { type: Type.NUMBER },
              maintainabilityIndex: { type: Type.NUMBER },
              issues: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    line: { type: Type.NUMBER },
                    type: { type: Type.STRING },
                    message: { type: Type.STRING },
                    severity: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
                  }
                }
              },
              securityIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
              performanceIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error (reviewCode):", error);
      throw error;
    }
  },

  /**
   * Fixes failing test scripts using error traces.
   */
  async healScript(script: string, error: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Fix the failing test script. 
      Broken Script: ${script}
      Error Logs: ${error}
      Use self-healing strategies like dynamic waits or relative selectors. Return ONLY code.`,
    });
    return response.text || '';
  },

  /**
   * Predicts potential defect areas based on repo context.
   */
  async predictDefects(context: string): Promise<PredictiveAnalysis> {
    const ai = getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Predict defect hotspots based on this context: ${context}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              highRiskFiles: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    file: { type: Type.STRING },
                    risk: { type: Type.NUMBER },
                    reason: { type: Type.STRING }
                  }
                }
              },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              testingFocus: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error (predictDefects):", error);
      throw error;
    }
  },

  async analyzeCoverage(requirements: string, existingTests: string): Promise<CoverageGap[]> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Requirements: ${requirements}\nTests: ${existingTests}\nIdentify coverage gaps.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              requirementId: { type: Type.STRING },
              requirementTitle: { type: Type.STRING },
              gapSeverity: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
              missingScenarios: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestedAutomations: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  async analyzePerformance(metrics: string): Promise<PerformanceInsight[]> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze these metrics: ${metrics}. Identify bottlenecks.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              metric: { type: Type.STRING },
              currentValue: { type: Type.STRING },
              targetValue: { type: Type.STRING },
              status: { type: Type.STRING, enum: ['Critical', 'Warning', 'Healthy'] },
              insight: { type: Type.STRING },
              remediation: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  },

  createChat() {
    const ai = getAI();
    return ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are the QA-Nexus Lead Architect. Provide expert, professional advice on testing strategies, automation, and DevOps. Be concise and technical."
      }
    });
  }
};
