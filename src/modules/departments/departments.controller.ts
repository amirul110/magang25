import { Request, Response } from "express";
import { errorResponse } from "@utils/response.js";
import { API_STATUS } from "@constants/general.js";
import { appLogger } from "@utils/logger.js";
import {
  getAllDepartmentsFeature,
  getDepartmentFeatureById,
} from "./departments.model.js";

/**
 * [GET] /departments_feature
 */
export const fetchDepartmentsFeatureList = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await getAllDepartmentsFeature();

    const now = new Date();
    const datetime = now
      .toISOString()
      .replace(/[-T:Z.]/g, "")
      .slice(0, 14);

    return res.status(200).json({
      status: "00",
      message: "Data Departments Feature Berhasil Didapatkan",
      datetime: datetime,
      // Key JSON saya ubah sesuai permintaan nuansa feature
      departments_feature: data,
    });
  } catch (error) {
    const dbError = error as unknown;
    appLogger.error(`Error fetching departments feature list: ${dbError}`);
    return errorResponse(
      res,
      API_STATUS.FAILED,
      "Terjadi kesalahan pada server",
      500
    );
  }
};

export const fetchDepartmentFeatureById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return errorResponse(res, API_STATUS.BAD_REQUEST, "ID tidak valid.", 400);
    }

    const data = await getDepartmentFeatureById(id);

    const now = new Date();
    const datetime = now
      .toISOString()
      .replace(/[-T:Z.]/g, "")
      .slice(0, 14);

    // Handle 404 Not Found (Status "03")
    if (!data) {
      return res.status(404).json({
        status: "03",
        message: "Departemen tidak ditemukan",
        datetime: datetime,
      });
    }

    // Handle Success (Status "00")
    return res.status(200).json({
      status: "00",
      message: "Data Departemen Berhasil Didapatkan",
      datetime: datetime,
      // Kita konsisten pakai key 'departments_feature' ya
      departments_feature: data,
    });
  } catch (error) {
    const dbError = error as unknown;
    appLogger.error(`Error fetching department by id: ${dbError}`);
    return errorResponse(
      res,
      API_STATUS.FAILED,
      "Terjadi kesalahan pada server",
      500
    );
  }
};
