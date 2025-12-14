import Joi from "joi";

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: "Validasi gagal",
        details: error.details.map((d) => d.message)
      });
    }

    next();
  };
};

export default validate;
