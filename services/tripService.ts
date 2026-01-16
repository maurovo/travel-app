import { db } from "./firebaseConfig";
import {collection, addDoc, doc, deleteDoc, getDocs, query, where, updateDoc, getDoc} from 'firebase/firestore'

export interface Trip {
  id?: string;
  userId: string;
  destinationName: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelType: string;
  notes: string;
  imageUri?: string;
  locationCoords?: string;
}

const tripsCollection = collection(db, "trips");

export const tripService = {
  async createTrip(tripData: Omit<Trip, "id">) {
    try {
      const docRef = await addDoc(tripsCollection, tripData);
      return docRef.id;
    } catch (error) {
      console.error("Error adding trip: ", error);
      throw error;
    }
  },

  async updateTrip(tripId: string, tripData: Partial<Trip>) {
    try {
      const tripRef = doc(db, "trips", tripId);
      await updateDoc(tripRef, tripData);
    } catch (error) {
      console.error("Error updating trip: ", error);
      throw error;
    }
  },

  async getTripsByUser(userId: string) {
    const q = query(tripsCollection, where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trip));
  },

  async getTripById(tripId: string): Promise<Trip | null> {
    try {
      const tripRef = doc(db, "trips", tripId);
      const docSnap = await getDoc(tripRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Trip;
      }
      return null;
    } catch (error) {
      console.error("Error fetching trip by ID: ", error);
      throw error;
    }
  },

  async deleteTrip(tripId: string) {
    try {
      const tripDoc = doc(db, "trips", tripId);
      await deleteDoc(tripDoc);
    } catch (error) {
      console.error("Error deleting trip: ", error);
      throw error;
    }
  },

  async addFeedback(userId: string, userEmail: string, message: string) {
    try {
      await addDoc(collection(db, "feedback"), {
        userId,
        userEmail,
        message,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Fout bij opslaan feedback:", error);
      throw error;
    }
  }
};