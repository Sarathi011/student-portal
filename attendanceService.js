import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

const attendanceRef = collection(db, "attendance");

export const saveAttendance = async (attendanceData) => {
  const q = query(
    attendanceRef,
    where("studentId", "==", attendanceData.studentId),
    where("date", "==", attendanceData.date)
  );

  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    return;
  }

  await addDoc(attendanceRef, attendanceData);
};

export const getAttendance = async () => {
  const data = await getDocs(attendanceRef);

  return data.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};