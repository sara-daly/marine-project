import API from "./api";

/*
|--------------------------------------------------------------------------
| 1️⃣ CREATE A NEW RATING
|    POST /rating
|
| 📌 How to use in frontend:
|
| const data = {
|   userID,
|   productID,
|   orderID,
|   ratingNumber,
| };
|
| const res = await createRating(data);
|--------------------------------------------------------------------------
*/
export const createRating = async (ratingData) => {
  const response = await API.post("/rating", ratingData);
  return response.data;
};

/*
|--------------------------------------------------------------------------
| 2️⃣ GET AVERAGE RATING FOR A PRODUCT
|    GET /rating?productID=xxxx
|
| 📌 How to use in frontend:
|
| const res = await getAverageRating(productID);
| console.log(res.averageRating);
|--------------------------------------------------------------------------
*/
export const getAverageRating = async (productID) => {
  const response = await API.get(`/rating`, {
    params: { productID },
  });
  return response.data;
};
