export function filterAllowedParameters(data, allowedParameters) {
  return Object.keys(data)
    .filter((key) => allowedParameters.includes(key))
    .reduce((obj, key) => {
      obj[key] = data[key];
      return obj;
    }, {});
}

export function validateRequiredParameters(data, requiredParameters) {
  const missingParameters = requiredParameters.filter(
    (param) => !(param in data)
  );
  if (missingParameters.length > 0) {
    throw new Error(
      `Missing required parameters: ${missingParameters.join(", ")}`
    );
  }
}

export const validateAndFilterMiddleware = (req, res, next) => {
  // Valida os parâmetros obrigatórios
  const missingParams = validateRequiredParameters(req.body, [
    "common_name",
    "scientific_name",
  ]);

  if (missingParams && missingParams.length > 0) {
    return res.status(400).json({
      error: "Missing required parameters",
      missingParams,
    });
  }

  // Filtra os parâmetros permitidos
  req.body = filterAllowedParameters(req.body, [
    "common_name",
    "scientific_name",
  ]);

  next();
};
