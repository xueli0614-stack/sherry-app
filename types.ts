export interface Motivations {
  functional: string;
  emotional: string;
  social: string;
}

export interface UserPersona {
  personaName: string;
  demographics: string;
  motivations: Motivations;
  frustrations: string[];
  psychologicalInsight: string; // Added for extra flavor provided by the model
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  data: UserPersona | null;
}