import API from "./api";

/*
|--------------------------------------------------------------------------
| CREATE CATEGORY
| POST /category/create
| Requires: categoryName
|
| 📌 Frontend usage:
|
| const res = await createCategory("Clothing");
| console.log(res.category);
|--------------------------------------------------------------------------
*/
export const createCategory = async (categoryName) => {
  const response = await API.post("/category/create", { categoryName });
  return response.data;
};
