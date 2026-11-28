export const createProduct = (req, res) => {
  console.log(req.body);
  console.log(req.files);
  return res.status(201).json({ message: "Dummy response" });
};
