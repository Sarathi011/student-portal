import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const studentCollection = collection(db, "students");

export const getStudents = async () => {
  const data = await getDocs(studentCollection);

  return data.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const addStudentDB = async (student) => {
  return await addDoc(studentCollection, student);
};

export const updateStudentDB = async (id, student) => {
  const studentDoc = doc(db, "students", id);

  return await updateDoc(studentDoc, student);
};

export const deleteStudentDB = async (id) => {
  const studentDoc = doc(db, "students", id);

  return await deleteDoc(studentDoc);
};