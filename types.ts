
export enum ProjectType {
  INSTITUCIONAL = 'Site Institucional',
  SISTEMA_WEB = 'Sistema Web',
  LANDING_PAGE = 'Landing Page',
  ECOMMERCE = 'E-commerce',
  OUTRO = 'Outro'
}

export enum BudgetRange {
  UP_TO_1K = 'Até R$ 1k',
  FROM_1K_TO_3K = 'De R$ 1k a R$ 3k',
  FROM_3K_TO_6K = 'De R$ 3k a R$ 6k',
  ABOVE_6K = 'Acima de R$ 6k'
}

export interface QuoteFormData {
  fullName: string;
  whatsapp: string;
  projectType: ProjectType | '';
  budget: BudgetRange | '';
  description: string;
}
