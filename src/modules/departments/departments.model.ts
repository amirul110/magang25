import { db } from "@database/connection.js";
// Import konstanta tabel BARU
import { OFFICE_TABLE, DEPT_FEATURE_TABLE } from "@constants/database.js";

export const getAllDepartmentsFeature = async (): Promise<any[]> => {
  // Ganti DEPARTMENT_TABLE menjadi DEPT_FEATURE_TABLE
  return await db(DEPT_FEATURE_TABLE)
    .select(
      `${DEPT_FEATURE_TABLE}.id`,
      // Sesuaikan nama kolom dengan yang Anda buat di migration tadi
      `${DEPT_FEATURE_TABLE}.feature_code as department_code`,
      `${DEPT_FEATURE_TABLE}.office_code`,
      `${OFFICE_TABLE}.name as office_name`,
      `${DEPT_FEATURE_TABLE}.feature_name as name`,
      `${DEPT_FEATURE_TABLE}.description`
    )
    .leftJoin(
      OFFICE_TABLE,
      `${DEPT_FEATURE_TABLE}.office_code`,
      `${OFFICE_TABLE}.office_code`
    )
    .orderBy(`${DEPT_FEATURE_TABLE}.id`, "asc");
};

export const getDepartmentFeatureById = async (
  id: number
): Promise<any | null> => {
  return await db(DEPT_FEATURE_TABLE)
    .select(
      `${DEPT_FEATURE_TABLE}.id`,
      // Mapping: feature_code database menjadi department_code di JSON
      `${DEPT_FEATURE_TABLE}.feature_code as department_code`,
      `${DEPT_FEATURE_TABLE}.office_code`,
      `${OFFICE_TABLE}.name as office_name`,
      // Mapping: feature_name database menjadi name di JSON
      `${DEPT_FEATURE_TABLE}.feature_name as name`,
      `${DEPT_FEATURE_TABLE}.description`,
      `${DEPT_FEATURE_TABLE}.created_at`, // Request butuh timestamp
      `${DEPT_FEATURE_TABLE}.updated_at`
    )
    .leftJoin(
      OFFICE_TABLE,
      `${DEPT_FEATURE_TABLE}.office_code`,
      `${OFFICE_TABLE}.office_code`
    )
    .where(`${DEPT_FEATURE_TABLE}.id`, id)
    .first();
};
