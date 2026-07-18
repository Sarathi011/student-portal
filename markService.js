import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const marksRef = collection(db, "marks");

export const getMarks = async () => {
  const data = await getDocs(marksRef);

  return data.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const addMark = async (mark) => {
  await addDoc(marksRef, mark);
};

export const updateMark = async (id, mark) => {
  const markDoc = doc(db, "marks", id);
  await updateDoc(markDoc, mark);
};

export const deleteMark = async (id) => {
  const markDoc = doc(db, "marks", id);
  await deleteDoc(markDoc);
};