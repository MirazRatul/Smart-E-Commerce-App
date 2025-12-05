import { collection, doc, getDocs } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useSelector } from "react-redux";

export const getProductsData = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));

    const list = [];
    querySnapshot.forEach((doc) => {
      list.push(doc.data());
    });

    return list;
  } catch (error) {
    console.error("Error fetching data: ", error);
  }
};

export const fetchUserOrders = async () => {
  const userID = auth.currentUser?.uid;
  try {
    const userOrdersRef = collection(doc(db, "users", userID), "orders");

    const querySnapshot = await getDocs(userOrdersRef);

    console.log("Query SnapShot is: ", querySnapshot.docs);

    const orderList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return orderList;

  } catch (error) {
    console.error("Error Fetching Orders: ", error);
  }
};
