import { asyncHandler } from '../utils/asyncHandler.js';
import { ContactService } from '../services/contact.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const submitContact = asyncHandler(async (req, res) => {
  await ContactService.submit(req.body, req.ip);
  res.status(201).json(successResponse("Enquiry submitted. We'll get back to you soon!"));
});
export const getContacts = asyncHandler(async (req, res) => {
  const result = await ContactService.getAll(req.query);
  res.json(successResponse('Contacts fetched', result.data, result.pagination));
});
export const updateContactStatus = asyncHandler(async (req, res) => {
  const contact = await ContactService.updateStatus(req.params.id, req.body.status, req.user._id);
  res.json(successResponse('Status updated', contact));
});
