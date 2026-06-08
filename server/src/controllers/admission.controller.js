import { asyncHandler } from '../utils/asyncHandler.js';
import { AdmissionService } from '../services/admission.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const submitAdmission = asyncHandler(async (req, res) => {
  const admission = await AdmissionService.submit(req.body, req.files || {});
  res.status(201).json(
    successResponse('Admission submitted successfully', {
      _id: admission._id, regNo: admission.regNo,
      studentName: admission.studentName, status: admission.status,
    })
  );
});

export const verifyAdmission = asyncHandler(async (req, res) => {
  const data = await AdmissionService.verifyByRegNo(req.params.regNo);
  res.json(successResponse('Admission verified', data));
});

export const getAdmissions = asyncHandler(async (req, res) => {
  const result = await AdmissionService.getAll(req.query);
  res.json(successResponse('Admissions fetched', result.data, result.pagination));
});

export const updateAdmissionStatus = asyncHandler(async (req, res) => {
  const admission = await AdmissionService.updateStatus(req.params.id, req.body);
  res.json(successResponse('Status updated', admission));
});
