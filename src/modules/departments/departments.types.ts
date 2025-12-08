export interface DepartmentFeature {
  id: number;
  department_code: string;
  office_code: string;
  name: string;
  description?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface untuk respon List (dengan office_name)
export interface DepartmentFeatureWithOffice extends DepartmentFeature {
  office_name: string;
}
