import { asyncHandler } from '../utils/asyncHandler.js';
import { CertificateService } from '../services/certificate.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const verifyCertificate = asyncHandler(async (req, res) => {
  const cert = await CertificateService.verifyByCertNo(req.params.certNo);
  res.json(successResponse('Certificate fetched', cert));
});

export const issueCertificate = asyncHandler(async (req, res) => {
  const cert = await CertificateService.issue(req.body, req.user._id);
  res.status(201).json(successResponse('Certificate issued', cert));
});

export const getCertificates = asyncHandler(async (req, res) => {
  const result = await CertificateService.getAll(req.query);
  res.json(successResponse('Certificates fetched', result.data, result.pagination));
});

export const revokeCertificate = asyncHandler(async (req, res) => {
  const cert = await CertificateService.revoke(req.params.id, req.body, req.user._id);
  res.json(successResponse('Certificate revoked', cert));
});
