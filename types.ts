
export enum QAFeature {
  DASHBOARD = 'dashboard',
  NL_TO_SCRIPT = 'nl_to_script',
  TEST_CASES = 'test_cases',
  BUG_ANALYZER = 'bug_analyzer',
  BUG_REPORTER = 'bug_reporter',
  SELF_HEALING = 'self_healing',
  CODE_REVIEW = 'code_review',
  PREDICTIVE = 'predictive',
  COVERAGE = 'coverage',
  PERFORMANCE = 'performance',
  ASSISTANT = 'assistant'
}

export interface TestCase {
  id: string;
  title: string;
  description: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  preconditions: string[];
  steps: string[];
  expectedResults: string[];
  status: 'Passed' | 'Failed' | 'Blocked' | 'Not Executed';
  automationStatus: 'Automated' | 'Manual' | 'To Be Automated';
}

export interface BugReport {
  id: string;
  title: string;
  description: string;
  stepsToReproduce: string[];
  expectedBehavior: string;
  actualBehavior: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  priority: 'High' | 'Medium' | 'Low';
  rootCause: string;
  fixSuggestions: string[];
}

export interface FormalBugReport {
  title: string;
  summary: string;
  environment: string;
  reproductionSteps: string[];
  expectedResult: string;
  actualResult: string;
  severity: string;
  priority: string;
  impactAnalysis: string;
  remedialActions: string[];
  regressionStrategy: string;
}

export interface CodeReviewResult {
  id: string;
  overallScore: number;
  complexityScore: number;
  maintainabilityIndex: number;
  issues: {
    line?: number;
    type: string;
    message: string;
    severity: 'High' | 'Medium' | 'Low';
  }[];
  securityIssues: string[];
  performanceIssues: string[];
  suggestions: string[];
}

export interface PredictiveAnalysis {
  highRiskFiles: { file: string; risk: number; reason: string }[];
  recommendations: string[];
  testingFocus: string[];
}

export interface CoverageGap {
  requirementId: string;
  requirementTitle: string;
  gapSeverity: 'High' | 'Medium' | 'Low';
  missingScenarios: string[];
  suggestedAutomations: string[];
}

export interface PerformanceInsight {
  metric: string;
  currentValue: string;
  targetValue: string;
  status: 'Critical' | 'Warning' | 'Healthy';
  insight: string;
  remediation: string;
}
