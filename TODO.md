# Task Tracking

## Goal

Fix the AsyncStorage "native module is null, cannot access legacy storage" error on signup and add console error logging.

## Steps

- [x] Diagnose AsyncStorage version mismatch (installed 3.1.1, expected 2.2.0)
- [x] Install correct AsyncStorage version 2.2.0 via `npx expo install @react-native-async-storage/async-storage`

### Console Error Logging

- [x] Add request/response error interceptor logging in `src/lib/axios.ts`
- [x] Add error logging in `src/features/auth/api/apiClient.ts` (requestWithFallback + register)
- [x] Add console error logging in `src/features/auth/components/signupform.tsx` catch block
- [x] Add console error logging in `src/features/auth/screens/emailverificationflow.tsx` catch block
- [x] Add console error logging in `src/features/auth/screens/loginflow.tsx` catch block

### Verification

- [ ] Run `npx expo start --clear` to rebuild with the correct native module
- [ ] Test signup flow
