import { SKIN_TYPES, SYMPTOMS, SkinType } from '@/data/expertData';

export interface RuleCalculationStep {
  symptomId: string;
  symptomName: string;
  cfPakar: number;
  cfUser: number;
  cfRule: number; // cfPakar * cfUser
}

export interface CombinationStep {
  stepNumber: number;
  symptomId: string;
  cfOld: number;
  cfRule: number;
  formulaStr: string;
  cfNew: number;
}

export interface SkinTypeDiagnosisResult {
  skinType: SkinType;
  ruleSteps: RuleCalculationStep[];
  combinationSteps: CombinationStep[];
  finalCf: number;
  finalPercentage: number;
}

export interface DiagnosisSummary {
  userAnswers: { [symptomId: string]: number };
  results: SkinTypeDiagnosisResult[];
  topResult: SkinTypeDiagnosisResult | null;
  selectedSymptomCount: number;
}

export function calculateCertaintyFactor(userAnswers: { [symptomId: string]: number }): DiagnosisSummary {
  let selectedCount = 0;
  Object.values(userAnswers).forEach((val) => {
    if (val > 0) selectedCount++;
  });

  const results: SkinTypeDiagnosisResult[] = SKIN_TYPES.map((skinType) => {
    const ruleSteps: RuleCalculationStep[] = [];
    
    // 1. Calculate CF Rule for each symptom of this skin type
    Object.entries(skinType.symptoms).forEach(([symptomId, cfPakar]) => {
      const symptomObj = SYMPTOMS.find((s) => s.id === symptomId);
      const cfUser = userAnswers[symptomId] ?? 0.0;
      const cfRule = Number((cfPakar * cfUser).toFixed(4));

      ruleSteps.push({
        symptomId,
        symptomName: symptomObj ? symptomObj.name : symptomId,
        cfPakar,
        cfUser,
        cfRule,
      });
    });

    // 2. Filter rule steps that have positive CF rule
    const activeSteps = ruleSteps.filter((step) => step.cfRule > 0);

    const combinationSteps: CombinationStep[] = [];
    let cfCombine = 0;

    if (activeSteps.length === 1) {
      cfCombine = activeSteps[0].cfRule;
      combinationSteps.push({
        stepNumber: 1,
        symptomId: activeSteps[0].symptomId,
        cfOld: 0,
        cfRule: activeSteps[0].cfRule,
        formulaStr: `${activeSteps[0].cfRule}`,
        cfNew: cfCombine,
      });
    } else if (activeSteps.length > 1) {
      // First pair
      const first = activeSteps[0];
      const second = activeSteps[1];

      // CF1 + CF2 * (1 - CF1)
      const c1 = first.cfRule;
      const c2 = second.cfRule;
      cfCombine = Number((c1 + c2 * (1 - c1)).toFixed(6));

      combinationSteps.push({
        stepNumber: 1,
        symptomId: `${first.symptomId}, ${second.symptomId}`,
        cfOld: c1,
        cfRule: c2,
        formulaStr: `${c1} + ${c2} * (1 - ${c1})`,
        cfNew: cfCombine,
      });

      // Subsequent steps
      for (let i = 2; i < activeSteps.length; i++) {
        const nextStep = activeSteps[i];
        const cfOld = cfCombine;
        const cfRule = nextStep.cfRule;
        cfCombine = Number((cfOld + cfRule * (1 - cfOld)).toFixed(6));

        combinationSteps.push({
          stepNumber: i,
          symptomId: nextStep.symptomId,
          cfOld: Number(cfOld.toFixed(4)),
          cfRule,
          formulaStr: `${Number(cfOld.toFixed(4))} + ${cfRule} * (1 - ${Number(cfOld.toFixed(4))})`,
          cfNew: cfCombine,
        });
      }
    }

    const finalPercentage = Number((cfCombine * 100).toFixed(2));

    return {
      skinType,
      ruleSteps,
      combinationSteps,
      finalCf: cfCombine,
      finalPercentage,
    };
  });

  // Sort results descending by finalCf
  const sortedResults = [...results].sort((a, b) => b.finalCf - a.finalCf);
  const topResult = sortedResults[0] && sortedResults[0].finalCf > 0 ? sortedResults[0] : null;

  return {
    userAnswers,
    results: sortedResults,
    topResult,
    selectedSymptomCount: selectedCount,
  };
}
