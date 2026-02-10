export type Lang = "es" | "en";

export type PackageTranslation = {
  lang: Lang;
  name: string;
  description?: string | null;
  includes?: string[] | null;
  excludes?: string[] | null;
  notes?: string[] | null;
};

export type PackageExtraTranslation = {
  lang: Lang;
  name: string;
  description?: string | null;
};

export type PackageExtra = {
  code: string;
  priceMXN: number;
  currency: string;
  isRequired: boolean;
  translation?: PackageExtraTranslation | null;
};

export type PackageItem = {
  image: any;
  id: string;
  code: string;
  isActive: boolean;
  adultPriceMXN: number;
  childPriceMXN: number;
  infantPriceMXN: number;
  currency: string;
  maxAdults?: number | null;
  maxChildren?: number | null;
  maxInfants?: number | null;
  ageRules?: {
    adultMin?: number;
    childMin?: number;
    childMax?: number;
    infantMax?: number;
  } | null;

  translation?: PackageTranslation | null;
  extras?: PackageExtra[] | null;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: any;
};
