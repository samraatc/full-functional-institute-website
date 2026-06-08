import { useState } from 'react';
import { admissionApi } from '../../api/admissionApi';
import { useDispatch } from 'react-redux';

/** Small helper to trigger admission verify on demand. */
export function useLazyVerifyAdmission() {
  const dispatch = useDispatch();
  const [state, setState] = useState({ data: null, error: null, isFetching: false, attempted: false });
  const trigger = async (regNo) => {
    setState((s) => ({ ...s, isFetching: true, attempted: true }));
    try {
      const data = await dispatch(admissionApi.endpoints.verifyAdmission.initiate(regNo, { forceRefetch: true })).unwrap();
      setState({ data, error: null, isFetching: false, attempted: true });
    } catch (error) {
      setState({ data: null, error, isFetching: false, attempted: true });
    }
  };
  return { trigger, ...state };
}
