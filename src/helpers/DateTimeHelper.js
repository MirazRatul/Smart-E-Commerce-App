import moment from "moment";

export const getDateFromFireStoreTimeStampObject = (firestoreDate) => {
  const date = new Date(firestoreDate.seconds * 1000);

  return moment(date).format("MMMM Do, hh:mm A");
};
