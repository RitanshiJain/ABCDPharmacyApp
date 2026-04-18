export const getErrorMessage = (error: any) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.Message ||
    error?.response?.data ||
    "Error occurred while processing your request"
  );
};